import {
  Injectable,
  ConflictException,
  BadRequestException,
  UnauthorizedException,
} from '@nestjs/common';
import { PrismaService } from 'prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { randomBytes } from 'crypto';

type MatchedType = {
  id: string;
  expiresAt: Date;
  revoked: boolean;
  userId: string;
};

@Injectable()
export class AuthService {
  constructor(
    private db: PrismaService,
    private jwt: JwtService,
  ) {}

  // Create user, create a credentials Account and return tokens (access + refresh)
  async register(dto: any) {
    const { email, password, name } = dto;

    if (!email || !password)
      throw new BadRequestException('email and password required');

    const existing = await this.db.user.findUnique({ where: { email } });
    if (existing) throw new ConflictException('User already exists');

    const hashed = await bcrypt.hash(password, 10);

    const user = await this.db.user.create({
      data: {
        email,
        password: hashed,
        name,
      },
    });

    // Create an account row for credentials provider
    await this.db.account.create({
      data: {
        userId: user.id,
        provider: 'credentials',
        providerAccountId: email,
        type: 'credentials',
      },
    });

    // After creating the user & credentials account, reuse login flow so tokens are issued consistently
    return this.login({ email, password });
  }

  // TODO: implement login/refresh/logout/Google flows (later)
  async login(
    dto: any,
  ): Promise<{ accessToken: string; refreshToken: string; user?: any }> {
    const { email, password } = dto;

    if (!email || !password)
      throw new BadRequestException('email and password required');

    const user = await this.db.user.findUnique({ where: { email } });
    if (!user) throw new UnauthorizedException('Invalid credentials');

    if (!user.password)
      throw new UnauthorizedException(
        'You has a Google Account. Please login with Google.',
      );

    const match = await bcrypt.compare(password, user.password);
    if (!match) throw new UnauthorizedException('Invalid credentials');

    const accessToken = await this.jwt.signAsync(
      { sub: user.id, email: user.email },
      { expiresIn: '15m' },
    );

    const refreshToken = randomBytes(48).toString('hex');
    const tokenHash = await bcrypt.hash(refreshToken, 10);
    const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000); // 30 days

    await this.db.refreshToken.create({
      data: {
        tokenHash,
        userId: user.id,
        expiresAt,
      },
    });

    return { accessToken, refreshToken, user };
  }

  async handleGoogleLogin(
    payload: any,
  ): Promise<{ accessToken: string; refreshToken: string; user?: any }> {
    // payload comes from Passport validate() in GoogleStrategy: { profile, providerAccessToken, providerRefreshToken }
    const { profile, providerAccessToken, providerRefreshToken } =
      payload || {};
    if (!profile) throw new BadRequestException('Google profile missing');

    const providerId = profile.id;
    const email = profile.emails?.[0]?.value;

    // Find existing account by provider id
    let account = await this.db.account.findUnique({
      where: {
        provider_providerAccountId: {
          provider: 'google',
          providerAccountId: providerId,
        },
      },
      include: { user: true },
    });

    let user = account?.user ?? undefined;

    // If no account found, try match by email
    if (!user && email) {
      user = (await this.db.user.findUnique({ where: { email } })) ?? undefined;
    }

    // Create user if not exists
    if (!user) {
      user = await this.db.user.create({
        data: {
          email,
          name: profile.displayName,
          image: profile.photos?.[0]?.value,
          emailVerified: new Date(),
        },
      });
    }

    // Create account linking user to google provider (if not exists)
    if (!account) {
      account = await this.db.account.create({
        data: {
          userId: user.id,
          provider: 'google',
          providerAccountId: providerId,
          type: 'oauth',
          access_token: providerAccessToken,
          refresh_token: providerRefreshToken,
        },
        include: { user: true },
      });
    } else {
      // Optionally update provider tokens
      await this.db.account.update({
        where: { id: account.id },
        data: {
          access_token: providerAccessToken,
          refresh_token: providerRefreshToken,
        },
      });
    }

    // Issue app tokens (access + refresh) and store hashed refresh token
    const accessToken = await this.jwt.signAsync(
      { sub: user.id, email: user.email },
      { expiresIn: '15m' },
    );

    const refreshToken = randomBytes(48).toString('hex');
    const tokenHash = await bcrypt.hash(refreshToken, 10);
    const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

    await this.db.refreshToken.create({
      data: {
        tokenHash,
        userId: user.id,
        expiresAt,
      },
    });

    return { accessToken, refreshToken, user };
  }

  async refreshTokens(
    token: string,
  ): Promise<{ accessToken: string; refreshToken: string }> {
    if (!token) throw new BadRequestException('Refresh token required');

    const candidates = await this.db.refreshToken.findMany({
      orderBy: { createdAt: 'desc' },
    });

    let matched: MatchedType | undefined = undefined;
    for (const row of candidates) {
      const ok = await bcrypt.compare(token, row.tokenHash);
      if (ok) {
        matched = row;
        break;
      }
    }

    if (!matched) throw new UnauthorizedException('Invalid refresh token');

    if (matched.revoked) {
      await this.db.refreshToken.updateMany({
        where: { userId: matched.userId, revoked: false },
        data: { revoked: true },
      });
      throw new UnauthorizedException(
        'Refresh token reuse detected — all sessions revoked. Please login again.',
      );
    }

    if (matched.expiresAt.getTime() < Date.now()) {
      await this.db.refreshToken.update({
        where: { id: matched.id },
        data: { revoked: true },
      });
      throw new UnauthorizedException('Refresh token expired');
    }

    const newPlain = randomBytes(48).toString('hex');
    const newHash = await bcrypt.hash(newPlain, 10);
    const newExpiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

    await this.db.$transaction([
      this.db.refreshToken.update({
        where: { id: matched.id },
        data: { revoked: true },
      }),
      this.db.refreshToken.create({
        data: {
          tokenHash: newHash,
          userId: matched.userId,
          expiresAt: newExpiresAt,
        },
      }),
    ]);

    const user = await this.db.user.findUnique({
      where: { id: matched.userId },
    });
    const accessToken = await this.jwt.signAsync(
      {
        sub: user?.id,
        email: user?.email,
      },
      { expiresIn: '15m' },
    );

    return { accessToken, refreshToken: newPlain };
  }

  async logout(token: string): Promise<void> {
    if (!token) return;

    const candidates = await this.db.refreshToken.findMany({
      orderBy: { createdAt: 'desc' },
    });

    let matched: MatchedType | undefined = undefined;
    for (const row of candidates) {
      if (await bcrypt.compare(token, row.tokenHash)) {
        matched = row;
        break;
      }
    }

    if (!matched) return;

    await this.db.refreshToken.update({
      where: { id: matched.id },
      data: { revoked: true },
    });
  }
}

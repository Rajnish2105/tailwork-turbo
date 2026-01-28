import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-google-oauth20';

@Injectable()
export class GoogleStrategy extends PassportStrategy(Strategy, 'google') {
  constructor() {
    super({
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: `${process.env.BACKEND_URL}/auth/google/callback`,
      scope: ['openid', 'profile', 'email'],
    });
  }

  async validate(accessToken, refreshToken, profile) {
    return {
      profile,
      providerAccessToken: accessToken,
      providerRefreshToken: refreshToken,
    };
  }
}

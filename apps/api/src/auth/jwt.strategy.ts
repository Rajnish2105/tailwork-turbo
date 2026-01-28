import { ExtractJwt } from 'passport-jwt';

const opts = {
  jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
  ignoreExpiration: false,
  algorithms: ['RS256'],
  secretOrKey: process.env.publicKey, // load public key from env or file
};

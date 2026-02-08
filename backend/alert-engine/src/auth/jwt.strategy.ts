import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET || 'dev-secret-change',
    });
  }

  // In a real system, you would fetch the user from the DB
  async validate(payload: any): Promise<any> {
    return {
      id: payload.sub,
      username: payload.username,
      roles: payload.roles ?? [],
    };
  }
}


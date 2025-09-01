import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

// @Injectable()
// export class JwtStrategy extends PassportStrategy(Strategy) {
//     constructor() {
//         super({
//             jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
//             secretOrKey: process.env.JWT_Secret_Key || 'supersecret',
//         });
//     }

//     async validate(payload: IJWT): Promise<IJWT> {
//         return { id : payload.id, email: payload.email };
//     }
// }
@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'jwt') {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
        ignoreExpiration: false,

      secretOrKey: "super-man"
    });
  }

  async validate(payload: any) {
    // 👇 This will be attached to req.user
    return { userId: payload.sub, email: payload.email };
  }
}

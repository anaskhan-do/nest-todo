

import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'entities/user.entity';
import { loginDto } from 'src/auu/dto/loginDto';
import { SignupDto } from 'src/auu/dto/signupDto';
import { ConfigService } from '@nestjs/config';


@Injectable()

export class AuthService {
  constructor(
    private jwtService: JwtService,
    @InjectRepository(User) private userRepo: Repository<User>,
  ) {}

  async register({ email, password }: SignupDto) {

try {
    
    const exist = await this.userRepo.findOne({ where: { email } });
    if (exist) throw new HttpException('User already exists', HttpStatus.CONFLICT);

    const hash = await bcrypt.hash(password, 10);
    const user = this.userRepo.create({ email, password: hash });
    await this.userRepo.save(user);

    return { message: 'User registered successfully' , user}
  

}catch(error) {
    throw new HttpException(error, HttpStatus.INTERNAL_SERVER_ERROR)
}

}

  async login({ email, password }: loginDto) {

 try {
    
   
    
   const user = await this.userRepo.findOne({ where: { email } });
    if (!user) throw new HttpException('User not found', HttpStatus.NOT_FOUND);

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) throw new HttpException('Invalid credentials', HttpStatus.UNAUTHORIZED);

    const payload = { sub: user.id, email: user.email };
    const token = this.jwtService.sign(payload,{secret:"super-man"})
    ;
  
  
    

    return {
      message: 'Login successful',
      token,
      user,
    };
  

 } catch (error) {

    throw error;
 }

  }}
  

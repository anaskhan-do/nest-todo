// import { HttpException, HttpStatus, Injectable, NotFoundException, UnauthorizedException } from "@nestjs/common";
// import { InjectRepository } from "@nestjs/typeorm";
// import { User } from "entities/user.entity";
// import { loginDto } from "src/auu/dto/loginDto";
// import { SignupDto } from "src/auu/dto/signupDto";
// import { Repository } from "typeorm";
// import * as bcrypt from 'bcrypt'
// import { JwtService } from "@nestjs/jwt";

import { Injectable } from "@nestjs/common";








@Injectable()
export class UserService {


    constructor(
     
    ) { }




  }
//     // async createUser({ email, password, ...data }: SignupDto) {

//     //     try {
//     //         const user = await this.userRepo.findOne({
//     //             where: { email: email.toLocaleLowerCase() }
//     //         })
//     //         if (user) throw new HttpException("User already exist", HttpStatus.BAD_REQUEST);


//     //         const hashPassword = await bcrypt.hash(password, 10)


//     //         const newUser = this.userRepo.create({

//     //             ...data,
//     //             email: email.toLocaleLowerCase(),
//     //             password: hashPassword

//     //         })

//     //         await this.userRepo.save(newUser)

//     //         return {
//     //             m: " User created succesfully ",
//     //             newUser
//     //         }

//     //     } catch (error) {

//     //         throw new HttpException(error, HttpStatus.INTERNAL_SERVER_ERROR)


//     //     }

//     // }






// // async loginUser({ email, password }: loginDto) {
// //   try {
// //     const user = await this.userRepo.findOne({
// //       where: { email: email.toLowerCase() },
      
// //     });

// //     if (!user) {
// //       throw new NotFoundException("Invalid credentialss");
// //     }

// //     const pass = await bcrypt.compare(password, user.password);
// //     if (!pass) {
// //       throw new UnauthorizedException("Invalid credentials");
// //     }

// //     const { password: _, ...userData } = user;

// //     const payload = { sub: user.id, email: user.email };
// //     const token = this.jwtService.sign(payload);

// //     return {
// //       message: "Login successful",
// //       user: userData,
// //       token,
// //     };
// //   } catch (error) {
    
// //     throw error; 
// //   }
// // }
//  }
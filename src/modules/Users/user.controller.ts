// import { Body, Controller, Post } from "@nestjs/common";
// import { UserService } from "./user.service";

import { Controller } from "@nestjs/common";
import { UserService } from "./user.service";







@Controller()
export class UserController {
    
constructor(
    private readonly UserService : UserService
){ }
}
// @Post('/Signup')

// async SignUp(

//     @Body() dto : SignupDto
// ){

// return await this.UserService.createUser(dto)

// }



// @Post('/Login')

// async login(

//     @Body()dto : loginDto
// ){
//     return await this.UserService.loginUser(dto)
// }

// }



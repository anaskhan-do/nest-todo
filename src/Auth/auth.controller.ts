import { Body, Controller, Post } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { SignupDto } from "src/auu/dto/signupDto";
import { loginDto } from "src/auu/dto/loginDto";
import { ApiTags } from "@nestjs/swagger";



@ApiTags("Auth")

@Controller('/Auth')
export class AuthController {
    
constructor(
    private readonly authService : AuthService
){ }

@Post('/Signup')

async SignUp(

    @Body() dto : SignupDto
){

return await this.authService.register(dto)

}

@Post('/Login')

async login(

    @Body()dto : loginDto
){
    return await this.authService.login(dto)
}

}

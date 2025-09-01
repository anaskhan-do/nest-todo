import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsLowercase, IsNotEmpty, IsString } from "class-validator";





export class loginDto {

@ApiProperty({example: "test@gmail.com"})
@IsString()
@IsNotEmpty()
@IsEmail()
@IsLowercase()
email : string ;


@ApiProperty({example : "1324"})
@IsString()
@IsNotEmpty()
password : string;

}
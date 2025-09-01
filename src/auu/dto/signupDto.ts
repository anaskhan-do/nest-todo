import { IsNotEmpty, IsString } from "class-validator";
import { loginDto } from "./loginDto";
import { ApiProperty } from "@nestjs/swagger";





export class SignupDto extends loginDto {


    @ApiProperty({example : "firstName"})
    @IsString()
    @IsNotEmpty()
    firstName : string;



@ApiProperty({example : "lastName"})
    @IsString()
    @IsNotEmpty()
    lastName : string;

}
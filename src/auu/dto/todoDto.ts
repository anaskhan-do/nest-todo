import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString } from "class-validator";







export class todoDto {

@ApiProperty({example:"todo title"})
@IsString()
@IsNotEmpty()
title : string


@ApiProperty({example : "todo description"})
@IsString()
@IsNotEmpty()
description : string



}



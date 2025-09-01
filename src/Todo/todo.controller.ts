import { Body, Controller, Delete, Get, Param, Post, Put, Req, UseGuards } from "@nestjs/common";
import { TodoService } from "./todo.service";
import { todoDto } from "src/auu/dto/todoDto";

import {  ApiBearerAuth, ApiTags } from "@nestjs/swagger";
import { JwtAuthGuard } from "src/auu/jwt-auth.guard";








@ApiTags("todo")
@ApiBearerAuth("access-token")
@Controller("todo")

export class TodoController {

constructor( private readonly todoService : TodoService) { }


  @UseGuards(JwtAuthGuard)
  @Post("create")

  async create(@Req() req: any, @Body() dto: todoDto) {
    return this.todoService.createTodo(req.user.userId, dto);
  }



//   @UseGuards(JwtAuthGuard)
//   @Post("create")
//   async create(@Req() req : CustomRequest, @Body() dto : todoDto) {
//     return this.todoService.createTodo(req,dto);
//   }

 
  // @Post('create')
  // async createTodo( @Body() dto: todoDto) {
  //   return this.todoService.createTodo(req.user.id ,dto);
  // }


 
@Put("updateTodo:id/")
async updateTodo(
    
    @Param("todoId") todoId : number,
    @Body() todoDto: todoDto
){

return await this.todoService.updateTodo(todoId , todoDto)


}


@Get("getAllTodo:id/")
async getAllTodo( @Param("userId")userId : number){

    return await this.todoService.getAllTodos(userId)

}

   



@Delete("deleteTodo:id")
async delTodo(@Param("todoId") todoId : number){

    return await this.todoService.delTodo(todoId)

}

   




















}



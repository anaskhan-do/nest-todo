import { HttpException, HttpStatus, Injectable, InternalServerErrorException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { log } from "console";
import { Todo } from "entities/todo.entity";
import { User } from "entities/user.entity";
import { todoDto } from "src/auu/dto/todoDto";

import { Repository } from "typeorm";







@Injectable()
export class TodoService {

    constructor(

        @InjectRepository(Todo)
        private readonly todoRepo: Repository<Todo>,

        @InjectRepository(User)
        private readonly userRepo: Repository<User>

    ) { }

    async createTodo(userId: number, dto: todoDto,) {
        try {

    
            const user = await this.userRepo.findOne({ where: { id: userId } })
            
            
            
            if (!user) throw new HttpException("user not found", HttpStatus.NOT_FOUND)


            const newTodo = this.todoRepo.create({

                title : dto.title,
                description : dto.description,
                userId
            })

            
            await this.todoRepo.save(newTodo);

            return {

                m: "todo created successfully",
                 newTodo
            }

        }
        catch (error) {

            throw new InternalServerErrorException("internal server error")

        }
    }



    async updateTodo(todoId: number, dto: todoDto) {


        const { title, description } = dto
        const todo = await this.todoRepo.findOne({ where: { id: todoId } })


        if (!todo) throw new HttpException("todod not found", HttpStatus.NOT_FOUND)


        if (title) todo.title = title
        if (description) todo.description = description

        const updatedTodo = await this.todoRepo.save(todo)

        return {

            message: "Todod updated successfully ",
            updatedTodo
        }

    }



    async getAllTodos(userId: number) {

        return this.todoRepo.find({
            where: { user: { id: userId } },
            relations: ["user"]
        })

    }




    async delTodo(todoId: number) {


        const todo = await this.todoRepo.findOne({ where: { id: todoId } })

        if (!todo) throw new HttpException("todo not found", HttpStatus.NOT_FOUND)


        await this.todoRepo.remove(todo)

        return {

            m: "Todo deleted successfully ",

        }


    }

}
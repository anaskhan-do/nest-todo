import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { User } from "./user.entity";
import { GlobalEntity } from "./global.entity";




@Entity('todos')

export class Todo extends GlobalEntity{


@Column({type : "varchar"})
title : string;

@Column({type : "varchar" , length : 1000})
description : string;

@Column()
userId: number;


@ManyToOne(() => User , (user) => user.todos , { cascade : true , onDelete: "CASCADE"})
user : User

}
import { CreateDateColumn, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";




export class GlobalEntity {


@PrimaryGeneratedColumn()
id : number ;

@CreateDateColumn()
createdAt : Date;


@UpdateDateColumn()
updatedAt : Date;


}



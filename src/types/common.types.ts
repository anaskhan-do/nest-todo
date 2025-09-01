




export interface IJWT  {

    id : number 
    email : string 

}

export interface CustomRequest extends Request {

    user : IJWT

}




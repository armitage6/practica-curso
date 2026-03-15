




export class Expenses {

    private name: string;
    private quantity: number;
    private id: number

    constructor(name : string, quantity : number, id : number){
        this.name = name;
        this.quantity = quantity;
        this.id  = id;
    }

    getName(){

        return this.name;
    }

    getQuantity(){

        return this.quantity;
    }

    getId(){

        return this.id;
    }

}
import type { InputsDate } from "../tipes/tipes";


export class Quote {

    public name : string;
    public year : number;
    public tipe : string;

    constructor(date : InputsDate){

        this.name = date.marca;
        this.year = Number(date.year);
        this.tipe = date.tipo;

    }

    calculateTotal(){
        let cantidad = 0;
        const base = 2000;

        switch (this.name) {
            case '1':
                cantidad = base * 1.15;
                break;
        
            case '2':
                cantidad = base * 1.03;
                break;
        
            case '3':
                cantidad = base * 1.20;
                break;
        
            default:
                break;
        }

        const diferencia = new Date().getFullYear() - this.year;

        cantidad -= ((diferencia * 3) * cantidad) / 100;

        if(this.tipe === 'base'){
            cantidad *= 1.30;
        }else{
            cantidad *= 1.50;
        }


        return cantidad;
 

    }


}
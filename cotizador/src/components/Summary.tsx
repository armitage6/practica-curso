import type { InputsDate } from '../tipes/tipes';

interface SummaryProps {
    date : InputsDate
    total : number
}


    
export const Summary = ({date, total} : SummaryProps) =>{


    const dateValue = ( ) => {

        switch (date.marca) {
            case '1':
                return 'Americano';
        
            case '2':
                return 'Asiatico';
        
            case '3':
                return 'Europeo';
        
            default:
                break;
        }

    } 






    return (
       <div className="resumen">
            <h3>Tu Resumen</h3>
            <p>Total: $ <span>{total}</span></p>
            <p>Marca: $ <span>{dateValue()}</span></p>
            <p>Año: $ <span>{date.year}</span></p>
            <p>Tipo: $ <span>{date.tipo}</span></p>
        </div>
    )

}
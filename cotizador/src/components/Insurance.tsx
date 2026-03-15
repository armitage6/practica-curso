import type { InputsDate } from "../tipes/tipes";
import { Summary } from "./Summary";
interface SummaryProps {
    calculateYear : () => number[];
    hanledClick : (e :React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) => void
    alert: string
    date: InputsDate
    total : number
    hanldeFormSubmit: (e: React.FormEvent<HTMLFormElement>) => void
    isSummary : boolean
    isSpinner: boolean
   
}

export const Insurance = ({calculateYear, hanledClick, alert, date, total, hanldeFormSubmit, isSummary, isSpinner} : SummaryProps) =>{








    return (
          <div className="main">
                <div className="container-main">
                <h2 className="text-center">COTIZA TU SEGURO DE AUTO</h2>
                <div className="container-content">



                <form 
                className="container-fielt" 
                id="form"
                onSubmit={(e) => hanldeFormSubmit(e)}
                >


                    <div className="fielt">
                        <label htmlFor="marca">Marca: </label>
                        <select 
                        name="marca" 
                        id="marca"
                        onChange={(e) => hanledClick(e)}
                        >
                            <option value="">-- Seleccionar --</option>
                            <option value="1">Americano</option>
                            <option value="2">Asiatico</option>
                            <option value="3">Europeo</option>
                        </select>
                    </div>

                    <div className="fielt">
                        <label htmlFor="year">Año: </label>
                        <select 
                        name="year" 
                        id="year"
                        onChange={(e) => hanledClick(e)}
                        >
                        {calculateYear().map((item, index) => {

                            return (
                                <option key={index} value={item}>{item}</option>
                            )
                        })}
                        </select>
                    </div>

                    <div className="aux">
                        <h3 className="text-center">Tipo Seguro</h3>
                        <div className="container-radio">


                            <div className="fielt-radio">
                                <label htmlFor="basico">Básico</label>
                                <input 
                                type="radio" 
                                name="tipo" 
                                id="basico" 
                                value="basico" 
                                
                                onChange={(e) => hanledClick(e)}
                                />
                            </div>
                            <div className="fielt-radio">
                                <label htmlFor="completo">Completo</label>
                                <input 
                                type="radio" 
                                name="tipo" 
                                id="completo" 
                                value="completo"
                                onChange={(e) => hanledClick(e)}
                                />
                            </div>

                        </div>

                    </div>






                    <button type="submit" className="btn-cotizar">Cotizar Seguro</button>

                        {alert === 'error' ? <div className="alert-error">Todos los Campos son Obligatorios</div> : alert === 'exito' ? <div className="alert-exits">Cotizando...</div> : '' }

                    <div id="summary">
                        {isSummary && <Summary date={date} total={total}/>}
                    </div>

                    {/* <div className="alert alert-error">
                        Todos Los campos son Obligatorios
                    </div>
                    <div className="alert alert-exits">
                        Cotizando...
                    </div>  */}


                    {isSpinner && <div className="spinner" >
                        <div className="rect1"></div>
                        <div className="rect2"></div>
                        <div className="rect3"></div>
                        <div className="rect4"></div>
                        <div className="rect5"></div>
                    </div>}

                </form>

            </div>


        </div>
          </div>
       
    )

}
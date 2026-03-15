import type { ObjSearchGlobal } from '../types/type';


export type propsSearch = {
    lease: ObjSearchGlobal[];
    displayFechas:  () => number[]
    addDateObj: (e: React.ChangeEvent<HTMLSelectElement>) => void
    filterDateObj: () => ObjSearchGlobal[]
}


export const Search = ({lease, displayFechas, addDateObj, filterDateObj} : propsSearch) => {






    return (
        <>
            <div className="container-main">
                <h1 className="text-center text-margin-top">Buscado De Partamento</h1>
                <form className="form">

                    <div className="container-fields ">

                        <div className="field">
                            <label htmlFor="ciudad">Ciudad</label>
                            <select 
                            name="ciudad" 
                            id="ciudad"
                            onChange={(e) => addDateObj(e)}
                            >
                                <option value="">-- Seleccione ---</option>
                                <option value="Santiago">Santiago</option>
                                <option value="Valparaiso">Valparaiso</option>
                                <option value="Concepción">Concepción</option>
                                <option value="La Serena">La Serena</option>
                                <option value="Antofagasta">Antofagasta</option>
                            </select>

                        </div>

                        <div className="field">
                            <label htmlFor="year">Año</label>
                            <select 
                            name="year" 
                            id="year"
                            onChange={(e) => addDateObj(e)}
                            >
                                <option value="">-- Seleccione ---</option>
                                {displayFechas().map(item => {

                                    return (
                                         <option value={item} key={item}>{item}</option>
                                    )
                                })}
                            </select>


                        </div>

                        <div className="field">
                            <label htmlFor="min">Pecio Minimo</label>
                            <select 
                            name="min" 
                            id="min"
                            onChange={(e) => addDateObj(e)}
                            >
                                <option value="">Seleccione</option>
                                <option value="200000">200,000</option>
                                <option value="300000">300,000</option>
                                <option value="400000">400,000</option>
                                <option value="500000">500,000</option>
                                <option value="600000">600,000</option>
                            </select>


                        </div>

                        <div className="field">
                            <label htmlFor="max">Precio Maximo</label>
                            <select 
                            name="max" 
                            id="max"
                             onChange={(e) => addDateObj(e)}
                            >
                                <option value="">Seleccione</option>
                                <option value="200000">200,000</option>
                                <option value="300000">300,000</option>
                                <option value="400000">400,000</option>
                                <option value="500000">500,000</option>
                                <option value="600000">600,000</option>
                            </select>


                        </div>

                        <div className="field">
                            <label htmlFor="habitaciones">Habitaciones</label>
                            <select 
                            name="habitaciones" 
                            id="habitaciones"
                            onChange={(e) => addDateObj(e)}
                            >
                                <option value="">Seleccione</option>
                                <option value="1">1</option>
                                <option value="2">2</option>
                                <option value="3">3</option>
                                <option value="4">4</option>
                            </select>


                        </div>

                        <div className="field">
                            <label htmlFor="tipo">Tipo De Propiedad</label>
                            <select 
                            name="tipo" 
                            id="tipo"
                            onChange={(e) => addDateObj(e)}
                            >
                                <option value="">Seleccione</option>
                                <option value="departamento">Departamento</option>
                                <option value="casa">Casa</option>
                                <option value="duplex">Dúplex</option>
                                <option value="studio">Studio</option>
                            </select>


                        </div>

                        <div className="field">
                            <label htmlFor="fachada">Color de Fachada</label>
                            <select 
                            name="fachada" 
                            id="fachada"
                            onChange={(e) => addDateObj(e)}
                            >
                                <option value="">Seleccione</option>
                                <option value="Blanco">Blanco</option>
                                <option value="Beige">Beige</option>
                                <option value="Gris">Gris</option>
                                <option value="Azul">Azul</option>
                            </select>


                        </div>




                    </div>


                </form>


                <h2 className="text-center text-margin-top">Resultado</h2>
                <div id="resultado">
                   {(filterDateObj().length)?  filterDateObj().map((item, index) => {
                        const {ciudad, year, precio, habitaciones, tipo, fachada} = item;
                        return(
                            <div className="text-result" key={`${year}-${fachada}-${index}`}>
                        La ciudad es {ciudad}, el año {year}, precio: {precio}, habitaciones: {habitaciones}, tipo: {tipo} y la pintura: {fachada}
                    </div>
                        )
                    }) :
                    <div className="text-result">Campos no Encontrados</div>
                        
                        

                    }
                </div>

            </div>

        </>)
}
 


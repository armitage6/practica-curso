import { Budget } from "../class/budget"

type BudgetUIProps = {
    budget: Budget | null
    quantity: number
    nameInput: string
    quantityInput: string
   setNameInput: React.Dispatch<React.SetStateAction<string>>
   setQuantityInput: React.Dispatch<React.SetStateAction<string>>
   hanldedSubmit: (e: React.FormEvent<HTMLFormElement>) => void
   deleteExpense: (id: number) => void
   updateBackGround:  () => string
}



export const BudgetUI = ({budget, quantity, nameInput, quantityInput, setNameInput, setQuantityInput, hanldedSubmit, deleteExpense, updateBackGround} : BudgetUIProps) => {



    return (
        <main className="main">

            <div className="container-main">


                <div className="container-gastos">

                    <div className="container-form">
                        <h3 className="text-center">Añade tus gastos aquí</h3>
                        <form
                            id="form"
                            className="form"
                            onSubmit={(e) => hanldedSubmit(e)}
                        >

                            <div className="field">
                                <label htmlFor="gasto">Gasto:</label>
                                <input
                                    type="text"
                                    id="gasto"
                                    name="gasto"
                                    placeholder="Nombre Gasto"
                                    value={nameInput}
                                    onChange={(e) => setNameInput(e.target.value)}
                                />
                            </div>
                            <div className="field">
                                <label htmlFor="cantidad">Cantidad:</label>
                                <input
                                    type="text"
                                    id="cantidad"
                                    name="cantidad"
                                    placeholder="Cantidad en $"
                                    value={quantityInput}
                                    onChange={(e) => setQuantityInput(e.target.value)}
                                />
                            </div>

                            <button type="submit" className="btn-add">Agregar</button>
                        </form>

                    </div>


                    <div className="container-list">
                        <h3 className="text-center">Listado</h3>
                        <div className="list-gasto" id="list-spent">
                            {budget?.getObjExpenses().map((item, index) => {


                                return(
                                    <div className="info-gasto" key={item.getId()} >
                                        <p>{item.getName()}</p>
                                        <p>$<span>{item.getQuantity()}</span></p>
                                        <button 
                                        className="btn-delete"
                                        onClick={() =>deleteExpense(item.getId())}
                                        >Borrar X</button>
                                    </div>
                                )
                            })}
                        </div>

                        <div className="container-money">
                            <div className="info-mony-succes ">
                                <p className="padding-left-right">Presupuesto: $ <span id="budget">{quantity}</span></p>
                            </div>
                            <div className={updateBackGround()  === "danger" ? 'info-mony-danger' : updateBackGround()  === "attention" ? 'info-mony-attention' : 'info-mony-succes'}>
                                <p className="padding-left-right">Restante: $ <span id="remaining">{budget?.getExpensesTotal()}</span></p>
                            </div>
                        </div>

                    </div>


                </div>
            </div>

        </main>
    )

}
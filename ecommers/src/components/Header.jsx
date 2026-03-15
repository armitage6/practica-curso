import { useMemo } from "react";

export const Header = ({ guitarArr, deleteCard, increase, decrement, emptyArr }) => {


    const exitsItem = useMemo(() => guitarArr.length === 0, [guitarArr]);
    const priceTotal = useMemo(() => guitarArr.reduce((total, item) => total + (item.quantity * item.price), 0), [guitarArr]);


    return (
        <>
            <header className="header">
                <div className="container container-content">
                    <div className="container-img-header">
                        <a href="index.html">
                            <img src="./img/logo.svg" alt="" />
                        </a>
                    </div>

                    <nav className="nav-header">
                        <div className="carrito">
                            <img className="img-fluid" src="./img/carrito.png" alt="imagen carrito" />
                            <div id="carrito" className="bg-white p-3">

                                {
                                    exitsItem ? (
                                        <p className="text-center">El carrito esta vacio</p>
                                    ) :
                                        (

                                            <table className="table">
                                                <thead>
                                                    <tr>
                                                        <th>Imagen</th>
                                                        <th>Nombre</th>
                                                        <th>Precio</th>
                                                        <th>Cantidad</th>
                                                        <th></th>
                                                    </tr>
                                                </thead>
                                                <tbody>

                                                    {guitarArr.map(item => {

                                                        const { id, name, image, description, price, quantity } = item;

                                                        return (
                                                            <tr key={id}>
                                                                <td>
                                                                    <img className="img-tbody" src={`./img/${image}.jpg`} alt="" />
                                                                </td>
                                                                <td>
                                                                    <p>{name}</p>
                                                                </td>
                                                                <td>
                                                                    <p>$ <span>{price}</span></p>
                                                                </td>
                                                                <td>
                                                                    <button
                                                                        className="btn-remove"
                                                                        onClick={() => decrement(id)}
                                                                    > -</button>
                                                                    <span>{quantity}</span>
                                                                    <button
                                                                        className="btn-add"
                                                                        onClick={() => increase(id)}
                                                                    >+</button>
                                                                </td>

                                                                <td>
                                                                    <button
                                                                        className="btn-delete"
                                                                        onClick={() => deleteCard(id)}
                                                                    >Eliminar</button>
                                                                </td>
                                                            </tr>

                                                        )
                                                    })}


                                                </tbody>

                                            </table>

                                        )
                                }



                                <p className="precio">Total pagar: $<span >{priceTotal}</span></p>








                                <button
                                    className="btn-dark"
                                    onClick={() => emptyArr()}
                                > Vaciar Carrito</button>
                            </div>
                        </div>


                    </nav>

                </div>


            </header>


        </>

    )
}
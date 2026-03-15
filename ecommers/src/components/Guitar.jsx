




export const Guitar = ({ item, handledClickGuitar }) => {

    const { id, name, image, description, price } = item;

    return (
        <>



            <div className="card">
                <img src={`./img/${image}.jpg`} alt="img-guitarra" />
                <div className="info-cart">
                    <h3>{name}</h3>
                    <p>{description}</p>
                    <p className="precio-guitar">$ <span>{price}</span></p>
                    <button onClick={() => handledClickGuitar(item)} className="btn-dark">Agregar Al Carrito</button>
                </div>

            </div>



        </>
    )

}
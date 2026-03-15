




export const Form = ({ initialContact, error, setError, contact, setContact, hanlendChange, handledSubmit, handleBlur, loading, success }) => {

    const { name, asunto, tel, email, message, pais, tipo, categoria } = contact;

    const opacity = Object.values(contact).includes('');



    return (
        <>

            <form className="form" onSubmit={handledSubmit}>

                <fieldset>
                    <legend>Tus Datos</legend>

                    <div className="field">
                        <label htmlFor="name">Nombre: </label>
                        <input className="input" id="name" name="name" type="text" placeholder="Tu Nombre" onChange={hanlendChange} onBlur={handleBlur} value={name} />

                    </div>
                    {error.name && <p className="alert">{error.name}</p>}
                    <div className="field">
                        <label htmlFor="asunto">Asunto: </label>
                        <input className="input" id="asunto" name="asunto" type="text" placeholder="Tu Asunto" onChange={hanlendChange} onBlur={handleBlur} value={asunto} />
                    </div>
                    {error.asunto && <p className="alert">{error.asunto}</p>}

                    <div className="field">
                        <label htmlFor="tel">Teléfono: </label>
                        <input className="input" id="tel" name="tel" type="tel" placeholder="Tu Teléfono" onChange={hanlendChange} onBlur={handleBlur} value={tel} />
                    </div>
                    {error.tel && <p className="alert">{error.tel}</p>}

                    <div className="field">
                        <label htmlFor="email">E-mail: </label>
                        <input className="input" id="email" name="email" type="email" placeholder="Tu E-mail" onChange={hanlendChange} onBlur={handleBlur} value={email} />
                    </div>
                    {error.email && <p className="alert">{error.email}</p>}

                    <div className="field">
                        <label htmlFor="message">Mensaje: </label>
                        <textarea id="message" name="message" onChange={hanlendChange} onBlur={handleBlur} value={message}></textarea>
                    </div>
                    {error.message && <p className="alert">{error.message}</p>}

                </fieldset>

                <fieldset>
                    <legend>País</legend>

                    <div className="field">
                        <label htmlFor="pais">País</label>
                        <select
                            id="pais"
                            name="pais"
                            value={pais}
                            onChange={hanlendChange} onBlur={handleBlur}
                        >
                            <option value="">-- Seleccione --</option>
                            <option value="CL">Chile</option>
                            <option value="CO">Colombia</option>
                            <option value="PR">Perú</option>
                            <option value="AR">Argentina</option>
                            <option value="MX">México</option>
                            <option value="CN">China</option>
                        </select>
                    </div>
                    {error.pais && <p className="alert">{error.pais}</p>}
                </fieldset>

                <fieldset>
                    <legend>Información Extra</legend>
                    <div className="field">
                        <label htmlFor="cliente">cliente</label>
                        <input type="radio" id="cliente" name="tipo" onChange={hanlendChange} onBlur={handleBlur} value="cliente" checked={tipo === 'cliente'} />
                    </div>


                    <div className="field">
                        <label htmlFor="proveedor">cliente</label>
                        <input type="radio" id="proveedor" name="tipo" onChange={hanlendChange} onBlur={handleBlur} value="proveedor" checked={tipo === 'proveedor'} />
                    </div>


                    <div className="field">
                        <label htmlFor="categoria">Categorías de Interes</label>
                        <input id="categoria" list="categorias" name="categoria" onChange={hanlendChange} onBlur={handleBlur} value={categoria} />
                        <datalist id="categorias" >
                            <option value="Cocina" />
                            <option value="Exterior" />
                            <option value="Recamara" />
                            <option value="Oficina" />
                            <option value="Televisión" />
                        </datalist>
                    </div>
                    {error.categoria && <p className="alert">{error.categoria}</p>}
                </fieldset>


                <div className="container-btn">
                    <input className={opacity ? "btn opacity" : "btn"} type="submit" value="Enviar Formulario" />
                    <input className="btn-reset" type="reset" onClick={() => {
                        setContact(initialContact);
                        setError({});
                    }} />
                </div>
            </form>

            {loading && <div className="container-spinner">
                <div id="spinner" className=" flex justify-center mt-10">
                    <div className="sk-chase">
                        <div className="sk-chase-dot"></div>
                        <div className="sk-chase-dot"></div>
                        <div className="sk-chase-dot"></div>
                        <div className="sk-chase-dot"></div>
                        <div className="sk-chase-dot"></div>
                        <div className="sk-chase-dot"></div>
                    </div>
                </div>
            </div>}

            {success && <div className="alertExits">Se Envio Correctamente</div>}

        </>
    )


}
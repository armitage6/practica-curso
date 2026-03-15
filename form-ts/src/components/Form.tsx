import type { DateObj } from '../types/types';

type FormErrors = Partial<Record<keyof DateObj, string>>;


type HeaderProps = {
    date: DateObj,
    validationObjFormBlur:  (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement, Element>) => void,
    handledChangeObjForm: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void
    isVoid: FormErrors;
    isOpacity: boolean
    handledFormSubmit: (e: React.FormEvent<HTMLFormElement>) => void
}


export const Form = ({date, validationObjFormBlur, handledChangeObjForm, isVoid, isOpacity, handledFormSubmit} : HeaderProps) => {
    
  

    



    return (
           <form className="form" id="form" onSubmit={(e) => handledFormSubmit(e)}>

                <div className="form-content">
                    <div className="container-text">
                        <h3>Welcome</h3>
                        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Nihil quo soluta placeat omnis cum,
                            eum sequi saepe magnam! Soluta repellat.</p>
                    </div>

                    <div className="info-form">
                        <p>Already have an account?<span className="color-blue"> Log in</span> </p>

                        <div className="input-form">
                            <div className="field">
                                <label htmlFor="name">Nombre</label>
                                <input 
                                type="text" 
                                name="name" 
                                id="name" 
                                placeholder="Name"
                                onBlur={e => validationObjFormBlur(e)}
                                onChange={(e) => handledChangeObjForm(e)}
                                value={date.name}
                                />
                            {isVoid.name && <p className='error'>El {isVoid.name} </p>}
                            </div>

                            <div className="field">
                                <label htmlFor="lastname">Apellido</label>
                                <input 
                                type="text" 
                                name="lastname" 
                                id="lastname" 
                                placeholder="lastname"
                                onBlur={e => validationObjFormBlur(e)}
                                onChange={(e) => handledChangeObjForm(e)}
                                 value={date.lastname}
                                />
                                 {isVoid.lastname && <p className='error'> {isVoid.lastname}</p>}
                            </div>

                            <div className="field">
                                <label htmlFor="tel">Numero</label>
                                <input 
                                type="tel" 
                                name="tel" 
                                id="tel" 
                                placeholder="945 232 341"
                                onBlur={e => validationObjFormBlur(e)}
                                onChange={(e) => handledChangeObjForm(e)}
                                value={date.tel} 
                                />
                                 {isVoid.tel && <p className='error'>{isVoid.tel}</p>}
                            </div>
                            <div className="field">
                                <label htmlFor="email">E-mail</label>
                                <input 
                                type="text" 
                                name="email" 
                                id="email" 
                                placeholder="Name@gmail.com"
                                onBlur={e => validationObjFormBlur(e)}
                                onChange={(e) => handledChangeObjForm(e)}
                                value={date.email} 
                                />
                                 {isVoid.email && <p className='error'> {isVoid.email }</p>}
                            </div>
                            <div className="field">
                                <label htmlFor="password">Contraseñá</label>
                                <input 
                                type="password" 
                                name="password" 
                                id="password" 
                                placeholder="password"
                                onBlur={e => validationObjFormBlur(e)}
                                onChange={(e) => handledChangeObjForm(e)}
                                value={date.password}
                                />
                                 {isVoid.password && <p className='error'> {isVoid.password } </p>}
                            </div>
                            <div className="field">
                                <label htmlFor="pais">País</label>
                                <select 
                                name="pais" 
                                id="pais"
                                onBlur={e => validationObjFormBlur(e)}
                                onChange={(e) => handledChangeObjForm(e)}
                                value={date.pais}
                                >
                                    <option value=""  >-- Seleccionar --</option>
                                    <option value="CH">Chile</option>
                                    <option value="MX">Mexico</option>
                                    <option value="CN">China</option>
                                    <option value="JN">Japón</option>
                                </select>
                                 {isVoid.pais && <p className='error'> {isVoid.pais} </p>}
                            </div>

                            <div className="field">
                                <div className="Checkbox">
                                    <input 
                                    type="Checkbox" 
                                    id="client" 
                                    name="client"
                                    onBlur={e => validationObjFormBlur(e)}
                                    onChange={(e) => handledChangeObjForm(e)}
                                    
                                    />
                                    <p> Cliente?</p>
                                     {isVoid.client && <div className='error'>{isVoid.client}</div>}
                                </div>
                                <div className="Checkbox">
                                    <input 
                                    type="Checkbox" 
                                    id="provider" 
                                    name="provider"
                                    onBlur={e => validationObjFormBlur(e)}
                                    onChange={(e) => handledChangeObjForm(e)}
                                    />
                                    <p> I agree top the <span className="color-blue">Terms, privaci policy</span> and
                                        <span className="color-blue">frees</span>
                                    </p>
                                     {isVoid.provider && <div className='error'>{isVoid.provider}</div>}    
                                </div>
                            </div>
                        </div>



                        <div className="container-btn">
                            <button disabled={!isOpacity } type="submit" className={isOpacity ? 'btn-submit' : 'btn-submit opacity' }>Enviar</button>
                        </div>

                    </div>




                </div>

            </form>

    )

}
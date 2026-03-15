
import { useState, useEffect } from 'react'
import { Form } from './components/Form'
import type { DateObj } from './types/types'

import './App.css'

function App() {

     const dateObj : DateObj = {
      id: 0,
      name: '',
      lastname: '',
      tel: '',
      email: '',
      password: '',
      pais: '',
      client: false,
      provider: false
    }

    const [date, setDate] = useState(dateObj)
    const [isVoid, setIsVoid] = useState({})
    const [isOpacity, setIsOpacity] = useState(false)

 
    

  const validationObjFormBlur = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) : void => {
      
    const { name, value, type} = e.target;
        
    if(type !== 'checkbox' && value.trim() === ''){
      
      setIsVoid(true);
      setIsVoid((prev) => ({
        ...prev,
        [name]: `El ${name} invalido`,
      }));


      validarObjVoid();
      return;    
    }


    if(name === 'email' && !validationEmail(value)){
      setIsVoid(true);
       setIsVoid((prev) => ({
        ...prev,
        [name]: `El ${name} mal escrito`,
      }));


      validarObjVoid();
      return;
    }

     setIsVoid(false);
    

      validarObjVoid();
  };
 

  const handledChangeObjForm = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) : void => {

    const element = e.target.type === 'checkbox' ? e.target.checked : e.target.value

     setDate(date => {
          return {
            ...date,
            [e.target.name]: element
          }
      })


  }


  const validarObjVoid = () => {

      if(Object.values(date).includes('')){
        setIsOpacity(false);

        return;
      }

      setIsOpacity(true);

  }

  const validationEmail = (email : string) => {
    const regex = /^\w+([.-_+]?\w+)*@\w+([.-]?\w+)*(\.\w{2,10})+$/
    return regex.test(email);

  } 


  const handledFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const newData = { ...date, id: Date.now() };

    setDate(newData)
   
    
   
    setDate(dateObj);
    validarObjVoid();
   
  }



  return (
    <>
      <main className="main">

        <div className="container-content container">

            <div className="container-img">
                <img src="../../public/img/img.png" alt="img" />
            </div>

            <Form 
                date={date}
                validationObjFormBlur= {validationObjFormBlur}
                handledChangeObjForm = {handledChangeObjForm}
                isVoid={isVoid}
                isOpacity={isOpacity}
                handledFormSubmit={handledFormSubmit}
            />


        </div>


    </main>

    </>
  )
}

export default App

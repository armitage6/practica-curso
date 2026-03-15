import type React from "react";
import { Insurance } from "./components/Insurance"
import { useState } from "react";
import type { InputsDate } from './tipes/tipes';
import { Quote } from "./class/Quote";



function App() {
 
  const [date, setDate] = useState<InputsDate>({
     marca : '',
     year : 0,
     tipo : '',
  });

  console.log(date)

  const [alert, setAlert] = useState('');
  const [total, setTotal] = useState(0);
  const [isSummary, setIsSummary] = useState(false);
  const [isSpinner, setSpinner] = useState(false);

  const calculateYear = () => {

    const max : number = new Date().getFullYear();
    const min : number = max - 26;
    const yearArr : number[]= []

    for(let i = max; i >= min; i--){
      yearArr.push(i);
    }

    return yearArr;
  }

  const hanledClick = (e :React.ChangeEvent<HTMLSelectElement | HTMLInputElement>)  =>{

    const {name, value} = e.target as HTMLSelectElement;

    setDate(e => {
      return {
        ...e,
        [name] : value,
      }
    })

  }

  const hanldeFormSubmit = (e : React.FormEvent<HTMLFormElement >) => {
    e.preventDefault();

    if(date.marca === '' || isNaN(date.year) || date.tipo === ''){

      
      setAlert('error');

      setTimeout(() =>{
      setAlert('')
      }, 3000)
  
      return;
    }

    setAlert('exito');
    setSpinner(true)

    





      const quote = new Quote(date);
      const quantity = quote.calculateTotal()
      setTotal(quantity);

      
      
     setTimeout(() =>{
      setIsSummary(true);  
      setSpinner(false)
      setAlert('');
      }, 3000)
      
  }



  return (
    <>
     
      <Insurance
      calculateYear={calculateYear}
      hanledClick={hanledClick}
      alert={alert}
      date={date}
      total={total}
      hanldeFormSubmit={hanldeFormSubmit}
      isSummary={isSummary}
      isSpinner={isSpinner}
      />

    </>
  )
}

export default App

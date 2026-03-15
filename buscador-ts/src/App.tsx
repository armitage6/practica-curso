import { useState } from 'react'
import { Search } from './components/Search'
import { lease } from './db/db'
 import type { ObjSearch, ObjSearchGlobal } from './types/type'



function App() {
 
  const objSearch : ObjSearch = {
    ciudad: '',
    year: 0,
    min: 0,
    max: 0,
    habitaciones: 0,
    tipo: '',
    fachada: '',
  }

  const [date, setDate] = useState(objSearch);

  const displayFechas = ():number[] => {
    const max = new Date().getFullYear();
    const min = max - 11;
    const years = []
    for(let i = max; i >= min; i--){
      years.push(i);
    }

    return years;
  }

  const addDateObj = (e: React.ChangeEvent<HTMLSelectElement>) => {

      const name = e.target.name;
      const value = e.target.value

        setDate(item => {

          if(name === 'year' || name === 'min' || name === 'max' || name === 'habitaciones') {
            return {
            ...item,
            [name]: parseInt(value)
            }
          }else{
            return {
            ...item,
            [name]: value
            }
          }
          
        })
        
      
  }



  const filterDateObj = () : ObjSearchGlobal[]  | [] => {

   
    const newDateFilterObj : ObjSearchGlobal[] = lease.filter(filterCity).filter(filterYear).filter(filterMin).filter(filterMax).filter(filterRoom).filter(filterType).filter(filterFront)

    console.log(newDateFilterObj)
    return newDateFilterObj

  }

  const filterCity = (lease : ObjSearchGlobal) => {
    console.log(lease)
    if(date.ciudad){
      return lease.ciudad === date.ciudad;
    }
    return lease;
  }
  const filterYear = (lease : ObjSearchGlobal) => {

    if(date.year){
      return lease.year === date.year;
    }
    return lease;
  }
  const filterMin = (lease : ObjSearchGlobal) => {

    if(date.min){
      return lease.precio >= date.min;
    }
    return lease;
  }
  const filterMax = (lease : ObjSearchGlobal) => {

    if(date.max){
      return lease.precio <= date.max;
    }
    return lease;
  }
  const filterRoom = (lease : ObjSearchGlobal) => {

    if(date.habitaciones){
      return lease.habitaciones === date.habitaciones;
    }
    return lease;
  }
  const filterType = (lease : ObjSearchGlobal) => {

    if(date.tipo){
      return lease.tipo === date.tipo;
    }
    return lease;
  }
  const filterFront = (lease : ObjSearchGlobal) => {

    if(date.fachada){
      return lease.fachada === date.fachada;
    }
    return lease;
  }


  return (
    <>
      <Search
      lease={lease}
      displayFechas={displayFechas}
      addDateObj={addDateObj}
      filterDateObj={filterDateObj}
      />
    </>
  )
}

export default App

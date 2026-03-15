
import { useState } from 'react'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { Guitar } from './components/Guitar'
import { db } from './data/db'
import './App.css'

function App() {

  const [data, setData] = useState(db);
  const [guitarArr, setGuitarArr] = useState([]);


  const handledClickGuitar = (guitar) => {

    const poss = guitarArr.findIndex(item => item.id === guitar.id);

    if (poss >= 0) {

      const newGuitar = guitarArr.map(item => {
        if (item.id === guitar.id) {
          return {
            ...item,
            quantity: item.quantity + 1
          }
        }
        return item;
      })
      setGuitarArr(newGuitar);
    } else {
      setGuitarArr([...guitarArr, { ...guitar, quantity: 1 }])
    }

  }

  const deleteCard = (id) => {

    setGuitarArr(guitar => guitar.filter(item => item.id !== id));

  }

  const increase = (id) => {

    const newArrCard = guitarArr.map(item => {
      if (item.id === id) {
        return {
          ...item,
          quantity: item.quantity + 1
        }
      }
      return item;
    })

    setGuitarArr(newArrCard);

  }

  const decrement = (id) => {

    const newArrCard = guitarArr.map(item => {
      if (item.id === id) {
        return {
          ...item,
          quantity: item.quantity - 1
        }
      }
      return item;
    })

    setGuitarArr(newArrCard);

  }

  const emptyArr = () => {
    setGuitarArr([]);
  }


  return (
    <>
      <Header
        guitarArr={guitarArr}
        deleteCard={deleteCard}
        increase={increase}
        decrement={decrement}
        emptyArr={emptyArr}
      />

      <main className=' container'>
        <h2 className="text-center text-margin-top">Nustra Colección</h2>

        <div className='container-card'>
          {data.map(item => {

            return (
              <Guitar
                key={item.id}
                item={item}
                handledClickGuitar={handledClickGuitar}
              />
            )

          })}
        </div>


      </main>

      <Footer />

    </>
  )
}

export default App

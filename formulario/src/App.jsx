
import { useState } from 'react'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { Form } from './components/form'

import './App.css'

function App() {
  const initialContact = {
    name: '',
    asunto: '',
    tel: '',
    email: '',
    message: '',
    pais: '',
    tipo: '',
    categoria: '',
  };


  const [contact, setContact] = useState(initialContact)

  const [error, setError] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);





  const hanlendChange = (e) => {
    const { name, value } = e.target;

    setContact((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;

    if (!value.trim()) {
      setError((prev) => ({
        ...prev,
        [name]: `El campo ${name} es obligatorio`,
      }));
      return;
    }

    if (name === 'email' && !validationemail(value)) {
      setError((prev) => ({
        ...prev,
        [name]: 'Email inválido',
      }));
      return;
    }

    setError((prev) => ({
      ...prev,
      [name]: '',
    }));
  };

  const validationemail = (email) => {

    const regex = /^\w+([.-_+]?\w+)*@\w+([.-]?\w+)*(\.\w{2,10})+$/;
    const result = regex.test(email);
    return result;

  }

  const handledSubmit = (e) => {
    e.preventDefault();

    setLoading(true);
    setSuccess(false);

    setTimeout(() => {

      setLoading(false);


      setContact(initialContact);
      setSuccess(true);

      setTimeout(() => {
        setSuccess(false);

      }, 3000)

    }, 3000)



  }



  return (
    <>
      <Header />

      <main className=' container'>
        <h2 className="text-center text-margin-top">Formulario</h2>


        <Form
          initialContact={initialContact}
          contact={contact}
          setContact={setContact}
          error={error}
          setError={setError}
          hanlendChange={hanlendChange}
          handleBlur={handleBlur}
          loading={loading}
          success={success}
          handledSubmit={handledSubmit}
        />



      </main>

      <Footer />

    </>
  )
}

export default App

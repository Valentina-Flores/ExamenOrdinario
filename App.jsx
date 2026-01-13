import { useEffect, useState } from 'react'
import TarjetaPais from './TarjetaPais'


function App() {
  const [paises, setPaises] = useState([])

  useEffect(() => {
    fetch(
      'https://restcountries.com/v3.1/all?fields=name,flags,capital,currencies,languages,population'
    )
      .then(respuesta => respuesta.json())
      .then(datos => setPaises(datos))
  }, [])

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">🌍 Países del Mundo</h1>

      <div className="row">
        {paises.map((pais, indice) => (
          <TarjetaPais key={indice} pais={pais} />
        ))}
      </div>
    </div>
  )
}

export default App

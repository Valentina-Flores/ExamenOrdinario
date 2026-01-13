function TarjetaPais({ pais }) {
  return (
    <div className="col-md-4 mb-4">
      <div className="card h-100 shadow-sm">
        <img
          src={pais.flags.png}
          className="card-img-top"
          alt={`Bandera de ${pais.name.common}`}
        />

        <div className="card-body">
          <h5 className="card-title">{pais.name.common}</h5>

          <p className="card-text">
            <strong>Capital:</strong>{' '}
            {pais.capital ? pais.capital[0] : 'No disponible'}
          </p>

          <p className="card-text">
            <strong>Población:</strong>{' '}
            {pais.population.toLocaleString()}
          </p>

          <p className="card-text">
            <strong>Idiomas:</strong>{' '}
            {pais.languages
              ? Object.values(pais.languages).join(', ')
              : 'No disponible'}
          </p>
        </div>
      </div>
    </div>
  )
}

export default TarjetaPais

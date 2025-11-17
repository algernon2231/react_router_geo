import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const CountryDetail = () => {
    const { countryName } = useParams();
    const [country, setCountry] = useState(null);

    useEffect( () => {

     fetch(`https://restcountries.com/v3.1/name/${countryName}?fullText=true`)
     .then(res => res.json())
     .then( data => setCountry(data[0]))
    },[countryName])

    if(!country) return <p>Loading...</p>
    
  return (
    <div>
        <h2>{ country.name.common}</h2>
        <p>Capital { country.capital?.[0]}</p>
        <p>Population: { country.population.toLocaleString()}</p>
        <p>Region: { country.region}</p>
        <br/>
        <img src={country.flags.png} alt="" />
    </div>
  )
}

export default CountryDetail
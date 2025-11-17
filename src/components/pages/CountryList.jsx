import React, { useEffect, useState } from 'react'
import { useParams, Link, Outlet } from 'react-router-dom'

const CountryList = () => {
     const { continentName} = useParams();
    const [countries, setCountries]   = useState([]);
    
    useEffect( () => {
         fetch(`https://restcountries.com/v3.1/region/${continentName}`)
          .then( res => res.json())
          .then( data => setCountries(data))
    },[continentName])
  return (
    <div>
        <h2>{ continentName } Countries</h2>
        <ul>
            { countries.map( country => (
                <li key = { country.cca3}>
                    <Link to = {`/continent/${continentName}/${country.name.common}`} >{country.name.common}</Link>
                </li>
            ))}
        </ul>

         <hr/>
         <Outlet/>
    </div>
  )
}

export default CountryList
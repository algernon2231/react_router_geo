import React from 'react'
import { Link } from 'react-router-dom'

const continents = ['Africa','Asia','Europe','Americas','Oceania']

const ContinentList = () => {
  return (
    <div>
         <h2>Continents</h2>
         <ul>
            { continents &&  continents.map( c => (
                <li key = { c}>
                    <Link to = {`/continent/${c}`}>{ c }</Link>
                </li>
            ))}
         </ul>
    </div>
  )
}

export default ContinentList
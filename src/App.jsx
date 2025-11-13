import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { inc, dec, incByAmount } from './counterSlice'
import { withdraw100, withdraw50, withdraw } from './atmSlice'
 const App = () => {
 // const count = useSelector( state => state.counter.value);
   const [number, setNumber] = useState(0);
  const   balance = useSelector(state => state.atm.balance); 
  const totalWithdrawn = useSelector(state => state.atm.withdraw);
   const history = useSelector( state => state.atm.history);
   const message = useSelector(state => state.atm.message);
  const dispatch = useDispatch();

  const  handleSubmit = (e) => {
    e.preventDefault(); 

    if(number ===0) {
         return; 
    }
      dispatch(withdraw(number));
      setNumber(0);
  }
  return (
    <div>
        <h2>Balance : { balance } </h2>
        <h3>Total withdrawn: {totalWithdrawn}</h3>

        <strong> { message.trim() !== '' ? message : ''} </strong>

        <strong>History Transaction</strong>
        <ul>
          { history.map((item, i) => (
              <li key = {i}> Widthdraw: {item.amount} - {item.time}  Balance: { item.balanceAfter }</li>
          ))}
        </ul>

      <button onClick = { () => dispatch(withdraw50()) }>Withdraw 50 </button>
      <button onClick={ () => dispatch(withdraw100()) }>Withdraw 100 </button>
      <br/>
      <h4>Nhap so tien ban muon rut</h4>


      <form onSubmit=  { handleSubmit}>
         <input type="number" value={number} onChange={e => setNumber(e.target.value) }  />
         <button type='submit'>Rut tien</button>
      </form>
    </div>
  )
}

export default App
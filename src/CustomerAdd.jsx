import React, { useState } from 'react'
import CustomerView from './CustomerView';

const CustomerAdd = () => {
  const [input, setInput] = useState("");
  const [customers, setCustomers] = useState([]);

  function addCustomer(){
    if(input){
      setCustomers((previousState)=> [...previousState, input]);
      setInput("");
    }
  }
  return (
    <div className='add-customer'>
      <h3 style={{ marginBottom: '15px', marginTop: '20px'}}>Add New Customer</h3>
      <input type="text" value={input} placeholder='Name' onChange={(e)=> setInput(e.target.value)}/>
      <button onClick={addCustomer}>Add</button>
      <CustomerView customers={customers}/>
    </div>
  )
}

export default CustomerAdd

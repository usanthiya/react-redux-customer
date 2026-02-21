import React, { useState } from 'react'

const CustomerAdd = () => {
  const [input, setInput] = useState("");
  const [customers, setCustomers] = useState([]);

  function addCustomer(){
    if(input){
      setCustomers((previousState)=> [...previousState, input]);
      console.log("customers: ", customers)
    }
  }
  return (
    <div className='add-customer'>
      <h3 style={{ marginBottom: '15px'}}>Add New Customer</h3>
      <input type="text" placeholder='Name' onChange={(e)=> setInput(e.target.value)}/>
      <button onClick={addCustomer}>Add</button>
    </div>
  )
}

export default CustomerAdd

import React, { useState } from 'react'
import { addCustomer as addCustomerAction } from './slices/customerSlice';
import { useDispatch } from 'react-redux';

const CustomerAdd = () => {
  const dispatch = useDispatch();
  const [input, setInput] = useState("");
  // const [customers, setCustomers] = useState([]);

  function addCustomer(){
    if(input){
      // setCustomers((previousState)=> [...previousState, input]);
      dispatch(addCustomerAction(input));
      setInput("");
    }
  }
  return (
    <div className='add-customer'>
      <h3 style={{ marginBottom: '15px', marginTop: '20px'}}>Add New Customer</h3>
      <input type="text" value={input} placeholder='Name' onChange={(e)=> setInput(e.target.value)}/>
      <button onClick={addCustomer}>Add</button>
    </div>
  )
}

export default CustomerAdd

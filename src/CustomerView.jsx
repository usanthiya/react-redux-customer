import React from 'react'

const CustomerView = () => {
  return (
    <div>
      <h3>Customer List</h3>
      <ul style={{listStyle: 'none'}}>
        {customers.map((customer)=> {
            <li>{customer}</li>
        })}
      </ul>
    </div>
  )
}

export default CustomerView

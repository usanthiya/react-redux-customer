import React from "react";

const CustomerView = ({ customers }) => {
  return (
    <div style={{ marginTop: "20px" }}>
      <h3 style={{ marginBottom: '10px'}}>Customer List</h3>
      <ul style={{ listStyle: "none" }}>
        {customers.map((customer) => (
          <li>{customer}</li>
        ))}
      </ul>
    </div>
  );
};

export default CustomerView;

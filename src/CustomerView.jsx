import React from "react";
import { useSelector } from "react-redux";
import { deleteCustomer } from "./slices/customerSlice";
import { useDispatch } from "react-redux";

const CustomerView = () => {
  const dispatch = useDispatch();
  const customers = useSelector((state) => state.customers);

  function deleteHandler(index) {
    dispatch(deleteCustomer(index));
  }
  return (
    <div style={{ marginTop: "20px" }}>
      <h3 style={{ marginBottom: "10px" }}>Customer List</h3>
      <ul style={{ listStyle: "none" }}>
        {customers.map((customer, index) => (
          <li>
            {customer}
            <button onClick={() => deleteHandler(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CustomerView;

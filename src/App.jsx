import "./App.css";
import CustomerAdd from "./CustomerAdd";
import { Provider } from "react-redux";
import { store } from './store';

function App() {
  return (
    <Provider store={store}>
      <div className="app">
        <h1>Customer Management System</h1>
        <CustomerAdd />
      </div>
    </Provider>
  );
}

export default App;

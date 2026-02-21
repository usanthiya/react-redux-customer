import "./App.css";
import CustomerAdd from "./CustomerAdd";
import { Provider } from "react-redux";
import { store } from './store';
import CustomerView from "./CustomerView";

function App() {
  return (
    <Provider store={store}>
      <div className="app">
        <h1>Customer Management System</h1>
        <CustomerAdd />
        <CustomerView />
      </div>
    </Provider>
  );
}

export default App;

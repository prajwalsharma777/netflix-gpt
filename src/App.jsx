import "./App.css";
import { Route, Routes } from "react-router-dom";
import Body from "./components/Body";
import appStore from "./utils/appStore";
import { Provider } from "react-redux";
import { Toaster } from "react-hot-toast";

function App() {
  return (
    <Provider store={appStore}>
      <Toaster />
      <Body />
    </Provider>
  );
}

export default App;

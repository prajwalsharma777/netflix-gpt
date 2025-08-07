import { Route, Routes } from "react-router-dom";
import Login from "./Login";
import Browse from "./Browse";
import Header from "./Header";

const Body = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Login />}></Route>
        <Route path="/Browse" element={<Browse />}></Route>
      </Routes>
    </div>
  );
};

export default Body;

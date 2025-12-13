import react from "react";
import Login from "../Frontend/Form";
import {Routes,Route} from "react-router-dom";
import Dashboard from "../Frontend/Dashboard";
const App = ()=>{
return(
  <>
  <Routes>
    <Route path="/" element={<Login/>}/>
    <Route path="/dashboard" element={<Dashboard/>}/>
  </Routes>
  </>
);
}
export default App;
import Navbar from '../Navbar';
 import Login from './login'; 
 import Signup from './Signup';
  import { Routes, Route } from 'react-router-dom'; 
  function App() { return ( <> <h1>Welcome</h1> <Navbar /> 
  <Routes> <Route path="/" element={<Signup />} /> 
  <Route path="/login" element={<Login />} /> </Routes> </> ); }
   export default App;
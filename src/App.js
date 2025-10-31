import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Navbar from './Navbar';
import Home from './Home';
import About from './About';
import Service from './Service';
import './App.css';
import User from './User';
import First from './First';
import Second from './Second';
import Error from './Error';  
import Allusers from './Allusers';
import Userdetails from './Userdetails';


function App() {
  return (
    <div className="App">
      <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path="/home" element={<Home/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/service" element={<Service/>}/>
        <Route path="/user" element={<User/>}>
        <Route path="first" element={<First/>}/>
        <Route path="second" element={<Second/>}/>
        

        
        </Route>
        <Route path="/*" element={<Error/>}/>
        <Route path="/All" element={<Allusers/>}/>
        <Route path="/all/:id" element={<Userdetails/>}/>
      </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;

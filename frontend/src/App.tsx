import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Header from './components/Header';
import Footer from './components/Footer';

import Order from './pages/Order';

import Home from './pages/Home';

import Admin from './pages/Admin';

import './styles/variables.css'
import './styles/fonts.css';
import './App.css'

function App() {
  return (
    
      <BrowserRouter>
        <Header/>


        
          <Routes>
            <Route path="/" element={<Home />}/>

            <Route path="/priser" element={<Home />}/>


            <Route path="/bestill" element={<Order />}/>
              

            <Route path="/om-oss" element={<Home />}/>


            <Route path="/referanser-anmeldelser" element={<Home />}/>



            <Route path="/" element={<Home />}/>


            <Route path="/admin" element={<Admin />}/>





            
          </Routes>



        

        <Footer />
      
      
      
      </BrowserRouter>
      
    
   



  )
}

export default App

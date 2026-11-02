import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';

import Header from './components/Header';
import Footer from './components/Footer';

import Order from './pages/Order';

import Home from './pages/Home';

import Admin from './pages/Admin';

import './styles/variables.css'
import './styles/fonts.css';
import './App.css'



function AppLayout() {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith("/admin");


  return (
      //Fjerner footer og header når bruker er på Admin side
       <>
            {!isAdmin && <Header />}

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/priser" element={<Home />} />
                <Route path="/bestill" element={<Order />} />
                <Route path="/om-oss" element={<Home />} />
                <Route path="/referanser-anmeldelser" element={<Home />} />

                <Route path="/admin" element={<Admin />} />
            </Routes>

            {!isAdmin && <Footer />}
        </>
      
    
   



  )
}

function App() {
    return (
        <BrowserRouter>
            <AppLayout />
        </BrowserRouter>
    );
}

export default App

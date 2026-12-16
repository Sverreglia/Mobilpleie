    import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';

    import Header from './components/header/Header';
    import Footer from './components/footer/Footer';

    import MobileBottomBar from './components/mobileBottomBar/MobileBottomBar';

    import Order from './pages/order/Order';

    import Home from './pages/home/home';

    import Admin from './pages/admin/Admin';

    import About from "./pages/about/about"

    import BookingSuccess from './pages/BookingSuccess/BookingSuccess';

    import './styles/variables.css'
    import './styles/fonts.css';
    import './App.css'
import Price from './pages/price/Price';
import Contact from './pages/contact/Contact';


import MyPageLayout from './pages/myPage/MyPageLayout';

import MyPage from './pages/myPage/MyPage';
import MyOrders from './pages/myPage/MyOrders';
import MyProfile from './pages/myPage/MyProfile';
import MyHistory from './pages/myPage/MyHistory.tsx';
import MyCars from './pages/myPage/MyCars';
import MyAgreement from './pages/myPage/MyAgreement';




    function AppLayout() {
    const location = useLocation();
    const isAdmin = location.pathname.startsWith("/admin");
    const isBookingSuccess = location.pathname.startsWith("/bekreftelse");
    const isMyPage = location.pathname.startsWith("/min-side");



    return (
        <>
            {!isMyPage && !isAdmin && !isBookingSuccess && <Header />}

                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/bestill/" element={<Order />} />
                    <Route path="/tjenester-priser/" element={<Price />} />
                    <Route path="/kontakt/" element={<Contact />} />
                    <Route path="/referanser-anmeldelser/" element={<Home />} />
                    <Route path="/om-oss/" element={<About />} />

                    <Route path="/bekreftelse/" element={<BookingSuccess />} />

                    <Route path="/admin/" element={<Admin />} />
                    
                    <Route path="/min-side" element={<MyPageLayout />}>
                        <Route index element={<MyPage />} />
                         <Route path="historikk" element={<MyHistory />} />
                        <Route path="biler" element={<MyCars />} />
                        <Route path="profil" element={<MyProfile />} />
                        <Route path="avtale" element={<MyAgreement />} />
                        
                    </Route>
                </Routes>
                
            {!isMyPage && !isAdmin && !isBookingSuccess && 
            <>

                <MobileBottomBar/>
                <Footer />
            
            </>
            }
        </>
        );
    }

    function App() {
        return (
            <BrowserRouter basename={import.meta.env.PROD ? "/ny" : "/"}>
                <AppLayout />
            </BrowserRouter>
        );
    }

    export default App

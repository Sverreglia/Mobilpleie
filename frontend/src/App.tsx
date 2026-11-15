    import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';

    import Header from './components/header/Header';
    import Footer from './components/footer/Footer';

    import Order from './pages/order/Order';

    import Home from './pages/home/home';

    import Admin from './pages/admin/Admin';

    import BookingSuccess from './pages/BookingSuccess/BookingSuccess';

    import './styles/variables.css'
    import './styles/fonts.css';
    import './App.css'



    function AppLayout() {
    const location = useLocation();
    const isAdmin = location.pathname.startsWith("/admin");
    const isBookingSuccess = location.pathname.startsWith("/bekreftelse");


    return (
        <>
            {!isAdmin && !isBookingSuccess && <Header />}

                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/bestill/" element={<Order />} />
                    <Route path="/tjenester-priser/" element={<Home />} />
                    <Route path="/kontakt/" element={<Home />} />
                    <Route path="/referanser-anmeldelser/" element={<Home />} />
                    <Route path="/om-oss/" element={<Home />} />

                    <Route path="/bekreftelse/" element={<BookingSuccess />} />

                    <Route path="/admin/" element={<Admin />} />
                </Routes>

            {!isAdmin && !isBookingSuccess && <Footer />}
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

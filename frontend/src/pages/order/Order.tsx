
import OrderForm from "@/features/booking/components/orderForm/OrderForm";
import ServiceContainer from "@/features/booking/components/serviceContainer/ServiceContainer";
import { useState, useEffect } from "react";
import styles from "./Order.module.css";

import services from '@/data/services';
import type Service from '@/data/Service';



function Order() {
    const [isBookingOpen, setIsBookingOpen] = useState(false);

    //Her lagrer hvilkle tjeneste som er trykket på, denne blir endret når bruker trykker på velg tjeneste 
    //Noe som 
    const [selectedService, setSelectedService] = useState<Service | null>(null);
    

    // Hindrer scrolling bak bookingvinduet
    useEffect(() => {
        if (!isBookingOpen) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        return () => {
            document.body.style.overflow = previousOverflow;
        };
    }, [isBookingOpen]);

    return (
        
        <main className={styles.main}>
            <section className={styles.servicesContainer}>
                {/* Tjenesten */}
                {services.map((service) => (
                    <ServiceContainer
                        key={service.id}
                        service={service}
                        onSelect={() => {
                            setIsBookingOpen(true);
                            setSelectedService(service);
                        ;
                        }}
                    />
                ))}
            </section>
            
            

            {/* Bookingvindu */}
            <div
                className={`${styles.bookingOverlay} ${
                    isBookingOpen ? styles.open : ""
                }`}
            >
                <div className={styles.bookingWindow}>

                    <header className={styles.bookingHeader}>
                        <h1>Booking</h1>
                        <div>

                        </div>
                        <button
                            type="button"
                            onClick={() => setIsBookingOpen(false)}
                        >
                            ✕
                        </button>
                    </header>

                    <div className={styles.bookingContent}>
                        {selectedService != null && (
                            <OrderForm 
                            key={selectedService.id}
                            onClose={() => setIsBookingOpen(false)}
                            selectedService={selectedService}
                            
                            />
                        )}
                        
                    </div>

                </div>
            </div>
        </main>
        
    );
}

export default Order;

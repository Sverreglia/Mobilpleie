
import { CalendarDays, ChevronRight } from "lucide-react";
import styles from "./orderCard.module.css";
import type Order from "@/features/dashboard/types/Order";


interface OrderCardProps {
    order: Order;
    //Argument som sendes kan enten være av Order eller null
    setOrderDetails: (order: Order | null) => void;

    orderDetails: Order | null;
}

function OrderCard({ order, setOrderDetails, orderDetails }: OrderCardProps) {

    //Setter blå ramme rundt riktig OrderCard som vises i OrderDetails
    const isActive = orderDetails?.orderId === order.orderId;

    function translateStatus(status: string): string {
        const translations: Record<string, string> = {
            upcoming: "Kommende",
            completed: "Fullført",
            cancelled: "Avbestilt"
        };

        return translations[status] || status;
    }

    //Formaterer dato fra UTC til mer lesbart, dersom dato er null settes teksten ikke satt, samt Calender komponent kan brukes til å oppdatere
    const formattedDate = order.appointmentAt == null ? "Ikke satt" : new Intl.DateTimeFormat("nb-NO", {
        weekday: "long",
        day: "numeric",
        month: "long",
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "Europe/Oslo"
    }).format(new Date(order.appointmentAt));

    

    

    return (
        <div className={`${styles.container} ${isActive ? styles.activeShownOrder : ""}`}>            
            {/* Kundeinformasjon */}
            <div className={styles.customer}>
                <span className={styles.bookingId}>
                    #{order.orderId}
                    
                </span>
                <span className={`${styles.status} ${styles[order.orderStatus]}`}>
                    {translateStatus(order.orderStatus)}
                </span>

                <h3>{order.customer.name}</h3>

                {/* Telefon og adresse */}
                <div className={styles.extraInfo}>
                    <p>{order.customer.phone}</p>
                    
                </div>
            </div>


            {/* Bilinformasjon */}
            <div className={styles.car}>
                <h3>{order.carModel}</h3>
                

                {/* Tjenester */}
                <div className={styles.extraInfo}>
                    {order.services.map((product, index) => (
                        <span
                            key={`${product.serviceName}-${index}`}
                            className={styles.service}
                        >
                            {product.serviceName}
                        </span>
                    ))}
                </div>
            </div>


            {/* Tidspunkt og varighet */}
            <div className={styles.time}>
                <div className={styles.timeInner}>
                    <div className={styles.scheduleItem}>
                        <CalendarDays size={20} className={order.appointmentAt == null ? styles.appointmentOrange : ""}/>
                        <span className={order.appointmentAt == null ? styles.appointmentOrange : ""}>
                            {formattedDate}
                        </span>
                    </div>

                    {/* <div className={styles.scheduleItem}>
                        <Clock size={20} />
                        <span>{order.duration}</span>
                    </div> */}
                </div>
                
                
                

            </div>


            {/* Pris, status og utvid-knapp */}
            <div className={styles.payment}>
                <h2>{order.price} kr</h2>

                

                <button
                    className={styles.dropdownButton}
                    
                    onClick={() => {
                        
                        setOrderDetails(order);
                    }}
                >
                    <ChevronRight
                        size={20}
                        className={styles.chevron}
                    />
                </button>
            </div>
            
            

        </div>
    );
}

export default OrderCard;


import { CalendarDays, ChevronRight } from "lucide-react";
import styles from "./orderCard.module.css";
import type Order from "@/features/dashboard/types/Order";


interface OrderCardProps {
    order: Order;
    setOrderDetails: (order: Order | null) => void;
    setShowInvoiceDraft: (order: Order) => void;
    cred: string;
    activeOrderId: number | null;
    setActiveOrderId: (id:number|null)=>void;
    closeOrderDetails: () => void;
    orderDetails: Order | null;
}

function OrderCard({ order, setOrderDetails, setActiveOrderId, orderDetails }: OrderCardProps) {
    console.log(order)

    function translateStatus(status: string): string {
        const translations: Record<string, string> = {
            upcoming: "Kommende",
            completed: "Fullført",
            cancelled: "Avbestilt"
        };

        return translations[status] || status;
    }

    
    const formattedDate = order.appointmentAt == null ? "Ikke satt" : new Intl.DateTimeFormat("nb-NO", {
    weekday: "long",
    day: "numeric",
    month: "long",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Europe/Oslo"
    }).format(new Date(order.appointmentAt));

    

    const isActive = orderDetails?.orderId === order.orderId;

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
                        <CalendarDays size={20} />
                        <span>{formattedDate}</span>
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
                        setActiveOrderId(order.orderId);
                    }}
                >
                    <ChevronRight
                        size={20}
                        className={styles.chevron}
                    />
                </button>
            </div>
            
            {/* <div className={styles.actions}>
                <OrderDetails

                    closeMobile={close}
                    order={order}
                    setShowInvoiceDraft={setShowInvoiceDraft}
                    cred={cred}
                    formattedDate={formattedDate}
                />
            </div> */}

        </div>
    );
}

export default OrderCard;

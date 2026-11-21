
import { CalendarDays, Clock, ChevronRight } from "lucide-react";
import styles from "./orderCard.module.css";
import type Order from "@/features/dashboard/types/Order";
import { useState } from "react";
import OrderDetails from "@/features/dashboard/components/orderDetails/orderDetails"


interface OrderCardProps {
    order: Order;
    showOrder: (order: Order) => void;
    showInvoice: (order: Order) => void;
    cred: string;
    activeOrderId: number | null;
    setActiveOrderId: (id:number|null)=>void;
}

function OrderCard({ order, showOrder, showInvoice, cred, activeOrderId, setActiveOrderId }: OrderCardProps) {

    const [expanded, setExpanded] = useState(false);

    function translateStatus(status: string): string {
        const translations: Record<string, string> = {
            upcoming: "Kommende",
            completed: "Fullført",
            cancelled: "Avbestilt"
        };

        return translations[status] || status;
    }

    function toggleExpanded() {
        setExpanded(prev => !prev);
        showOrder(order);
    }

    const isActive = activeOrderId === order.orderId;

    return (
        <div className={`${styles.container} ${isActive ? styles.activeShownOrder : ""}`}>

            {/* Kundeinformasjon */}
            <div className={styles.customer}>
                <span className={styles.bookingId}>
                    #{order.orderId}
                </span>

                <h3>{order.customer.name}</h3>

                {/* Telefon og adresse */}
                <div className={styles.extraInfo}>
                    <p>{order.customer.phone_number}</p>
                    <p>{order.customer.address}</p>
                </div>
            </div>


            {/* Bilinformasjon */}
            <div className={styles.car}>
                <h3>{order.carModel}</h3>
                <p>suv</p>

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
                        <span>{order.appointmentAt}</span>
                    </div>

                    <div className={styles.scheduleItem}>
                        <Clock size={20} />
                        <span>{order.duration}</span>
                    </div>
                </div>
                
                
                

            </div>


            {/* Pris, status og utvid-knapp */}
            <div className={styles.payment}>
                <h2>{order.price} kr</h2>

                <span className={`${styles.status} ${styles[order.orderStatus]}`}>
                    {translateStatus(order.orderStatus)}
                </span>

                <button
                    className={expanded ? `${styles.dropdownButton}` : `${styles.dropdownButton}`}
                    
                    onClick={() => {
                        toggleExpanded();
                        setActiveOrderId(order.orderId);

                    }}
                    aria-expanded={expanded}
                    aria-label={expanded ? "Lukk ordredetaljer" : "Vis ordredetaljer"}
                >
                    <ChevronRight
                        size={20}
                        className={`${styles.chevron} ${expanded ? styles.rotated : ""}`}
                    />
                </button>
            </div>
            <div className={`${styles.actions} ${expanded ? styles.expanded : ""}`}>
                <OrderDetails
                    order={order}
                    showInvoice={showInvoice}
                    cred={cred}
                />
            </div>

        </div>
    );
}

export default OrderCard;

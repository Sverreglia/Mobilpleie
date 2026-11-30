import type Order from "../../types/Order";
import styles from "./nextOrder.module.css"
import { ChevronRight } from "lucide-react";

interface NextOrderProps {
    order: Order;
    showOrder: (order: Order) => void;
    
}

function getDaysUntilOrder(appointmentAt: string): string {
    if (appointmentAt === null) {
        return "Ikke satt";
    }

    const today = new Date();
    const appointmentDate = new Date(appointmentAt);

    if (isNaN(appointmentDate.getTime())) {
        return "Ikke satt";
    }

    today.setHours(0, 0, 0, 0);
    appointmentDate.setHours(0, 0, 0, 0);

    const difference = appointmentDate.getTime() - today.getTime();
    const days = Math.ceil(difference / (1000 * 60 * 60 * 24));

    if (days < 0) return "Forfalt";
    if (days === 0) return "I dag";
    if (days === 1) return "Om 1 dag";

    return `Om ${days} dager`;
}




function nextOrder(
    { order, showOrder }: NextOrderProps
) {
    let daysUntil = "hei"
    if (order != null) {
        daysUntil = getDaysUntilOrder(order.appointmentAt)
        return (
        <div className={`${styles.container} ${styles.nextOrder}`}>
                    <div className={styles.nextHeader}>
                        <h2>Neste avtale</h2>
                        <span>{daysUntil}</span>
                    </div>

                    <div className={styles.nextCustomer}>
                        <h2>{order?.customer.name}</h2>
                        <p>{order?.carModel}</p>
                        <p>{order?.appointmentAt}</p>
                    </div>

                    <div className={styles.nextFooter}>
                        <span>{order?.orderStatus === "upcoming" ? "Kommende" : order?.orderStatus}</span>
                    </div>
                    <div className={styles.nextFooter}>
                        <button className={styles.dropdownButton} onClick={()=>showOrder(order)}>Gå til <ChevronRight size={20} /> </button>
                    </div>
                </div>
    )
    } else {
       return (<div className={`${styles.container} ${styles.nextOrder}`}>
                    <div className={styles.nextHeader}>
                        <h2>Ingen kommende avtale</h2>
                        
                    </div>

                </div>
       )
    }
    
    
}

export default nextOrder;
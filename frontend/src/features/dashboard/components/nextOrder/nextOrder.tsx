import type Order from "../../types/Order";
import styles from "./nextOrder.module.css"
import { ArrowRight, ChevronRight } from "lucide-react";

interface NextOrderProps {
    order: Order;
    showOrder: (order: Order) => void;
    
}

function nextOrder(
    { order, showOrder }: NextOrderProps
) {
    return (
        <div className={`${styles.container} ${styles.nextOrder}`}>
                    <div className={styles.nextHeader}>
                        <h2>Neste avtale</h2>
                        <span>Om 5 dager</span>
                    </div>

                    <div className={styles.nextCustomer}>
                        <h2>{order?.customer.name}</h2>
                        <p>{order?.carModel}</p>
                        <p>{order?.appointmentAt}</p>
                    </div>

                    <div className={styles.nextFooter}>
                        <span>{order?.orderStatus}</span>
                    </div>
                    <div className={styles.nextFooter}>
                        <button className={styles.dropdownButton} onClick={()=>showOrder(order)}>Gå til <ChevronRight size={20} /> </button>
                    </div>
                </div>
    )
}

export default nextOrder;
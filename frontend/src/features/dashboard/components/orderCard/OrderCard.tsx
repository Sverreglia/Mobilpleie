import { CalendarDays, Clock, ChevronRight } from "lucide-react";
import styles from "./orderCard.module.css";
import type Order from "@/features/dashboard/types/Order"

interface OrderCardProps {
  order: Order;
  showOrder: (order: Order) => void;
}

function OrderCard({ order, showOrder }: OrderCardProps) {

  function translateStatus(status: string): string {
        const translations: Record<string, string> = {
            upcoming : "Kommende",
            completed : "Fullført",
            cancelled : "Avbestilt"
        }

        return translations[status];
    }


  return (
    <div className={styles.container}>

      {/* Kundeinformasjon */}
      <div className={styles.customer}>
        <span className={styles.bookingId}>#64952208</span>

        <h3>{order.customer.name}</h3>
        <p>{order.customer.phone_number}</p>
        <p>{order.customer.address}</p>
      </div>

      {/* Bilinformasjon */}
      <div className={styles.car}>
        <h3>{order.carModel}</h3>
        <p>suv</p>





        {/*Lister alle produkter fra JSON response */}
        {order.services.map((product) => (
            <span className={styles.service}>{product.serviceName}</span>
        ))}
        
      </div>

      {/* Tidspunkt */}
      <div className={styles.time}>
        <div className={styles.scheduleItem}>
          <CalendarDays size={20} />
          <span>{order.appointmentAt}</span>
        </div>

        <div className={styles.scheduleItem}>
          <Clock size={20} />
          <span>{order.duration}</span>
        </div>
      </div>

      {/* Pris og status */}
      <div className={styles.payment}>
        <h2>{order.price} kr</h2>

        <span className={`${styles.status} ${styles[order.orderStatus]}`}>{translateStatus(order.orderStatus)}</span>

        <button className={styles.dropdownButton} onClick={()=>showOrder(order)} >
           <ChevronRight size={20} />
        </button>
      </div>

    </div>
  );
}

export default OrderCard
import { CalendarDays, Clock, MoreVertical } from "lucide-react";
import styles from "./orderCard.module.css";
import type Order from "@/features/dashboard/types/Order"

function OrderCard({ order }: { order: Order }){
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
      <div className={styles.vehicle}>
        <h3>{order.car_model}</h3>
        <p>suv</p>





        {/*Lister alle produkter fra JSON response */}
        {order.products.map((product) => (
            <span className={styles.service}>{product.price}</span>
        ))}
        
      </div>

      {/* Tidspunkt */}
      <div className={styles.schedule}>
        <div className={styles.scheduleItem}>
          <CalendarDays size={20} />
          <span>{order.appointment_at}</span>
        </div>

        <div className={styles.scheduleItem}>
          <Clock size={20} />
          <span>{order.duration}</span>
        </div>
      </div>

      {/* Pris og status */}
      <div className={styles.payment}>
        <h2>{order.price}</h2>

        <span className={styles.status}>Fullført</span>

        <button className={styles.menuButton}>
          <MoreVertical size={20} />
        </button>
      </div>

    </div>
  );
}

export default OrderCard
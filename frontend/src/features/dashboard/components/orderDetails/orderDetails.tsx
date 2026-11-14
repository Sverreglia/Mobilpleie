
import type Order from "./../../types/Order"
import styles from "./orderDetails.module.css"
import {
    sendThankYouMail,
    sendOrderMail
} from "@/api/services/emailActions";

import { deleteOrder } from "@/api/delete/deleteOrder";
import { updateOrderStatus } from "@/api/put/updateOrderStatus";

interface orderDetailsProps {
    order: Order;
    showInvoice: (order: Order) => void; 
    cred: string
}





function orderDetails({ order, showInvoice, cred }: orderDetailsProps) {
    return (
        <div className={styles.container}>
            {/*Header*/}
            <div>
                {order.customer.name}
            </div>

            {/*Info*/}
            <div>

            </div>

            {/*Betaling*/}
            <div>

            </div>

            {/*Handling*/}
            <div>
                <h3>Handlinger</h3>
                <div className={styles.button_container}>
                    <div>
                        <button onClick={() => showInvoice(order)} className={styles.buttonAction}>Faktura utkast</button>
                        <button onClick={() => sendThankYouMail(order.orderId, cred)} className={styles.buttonAction}>Send kvittering</button>
                        <button onClick={() => sendOrderMail(order.orderId, cred)} className={styles.buttonAction}>Send takkemail</button>
                    </div>
                    <div>
                        <button onClick={() => updateOrderStatus(order.orderId, "completed", cred)} className={styles.buttonAction}>Marker som fullført</button>
                        <button onClick={() => deleteOrder(order.orderId, cred)} className={styles.buttonAction}>Slett bestilling</button>
                    </div>
                    

                </div>
            </div>






        </div>
    )
}

export default orderDetails;
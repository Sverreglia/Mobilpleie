
import type Order from "./../../types/Order"
import styles from "./orderDetails.module.css"
import {
    sendThankYouMail,
    sendOrderMail
} from "@/api/services/emailActions";

import { deleteOrder } from "@/api/delete/deleteOrder";
import { updateOrderStatus } from "@/api/put/updateOrderStatus";
import useApiAction from "@/features/dashboard/hooks/useApiAction"


/*Icons */
import { FileText, ReceiptText, Send, CircleCheck, Trash2 } from "lucide-react";


/*Components*/
import Actionbutton from "@/features/dashboard/components/actionButton/ActionButton/actionButton"






interface orderDetailsProps {
    order: Order;
    showInvoice: (order: Order) => void; 
    cred: string
}




function orderDetails({ order, showInvoice, cred }: orderDetailsProps) {
    

    const orderMailSent = order.emails?.some(
        email =>
            email.templateName === "order_mail" &&
            ["sent", "opened"].includes(email.status)
    );

    const thankMailSent = order.emails?.some(
        email =>
            email.templateName === "thank_mail" &&
            ["sent", "opened"].includes(email.status)
    );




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
                        <button
                            onClick={() => showInvoice(order)}
                            className={`${styles.buttonAction}`}
                        >
                            <FileText size={16} />
                            Fakturautkast
                        </button>

                        

                        <Actionbutton 
                        action={() => sendOrderMail(order.orderId, cred)} 
                        className={`${styles.buttonAction} ${orderMailSent ? styles.disable : ""}`}
                        disable={false}
                        >
                            <ReceiptText size={16} />
                            Send Ordre
                        </Actionbutton>

                        <Actionbutton 
                        action={() => sendThankYouMail(order.orderId, cred)} 
                        className={`${styles.buttonAction} ${thankMailSent || order.orderStatus === "upcoming" ? styles.disable : ""}`}
                        disable={order.orderStatus === "upcoming"}
                        >
                            <Send size={16} />
                            Send takkemail
                        </Actionbutton>
                        

                        
                    </div>

                    <div>
                        <Actionbutton 
                        action={() => updateOrderStatus(order.orderId, "completed", cred)} 
                        className={`${order.orderStatus === "completed" ? styles.disable : ""} ${styles.buttonAction}`}
                        disable={order.orderStatus == "completed"}
                        >
                            <CircleCheck size={16} />
                            Marker som fullført
                        </Actionbutton>
                        <Actionbutton 
                        action={() => deleteOrder(order.orderId, cred)} 
                        className={styles.buttonAction}
                        disable={false}
                        >
                            <Trash2 size={16} />
                            Slett bestilling
                        </Actionbutton>
                        
                    </div>
                    

                </div>
            </div>






        </div>
    )
}

export default orderDetails;
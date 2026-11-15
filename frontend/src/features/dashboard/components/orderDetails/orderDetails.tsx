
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
                            className={styles.buttonAction}
                        >
                            <FileText size={16} />
                            Fakturautkast
                        </button>

                        

                        <Actionbutton action={() => sendThankYouMail(order.orderId, cred)} className={styles.buttonAction}>
                            <ReceiptText size={16} />
                            Send kvittering
                        </Actionbutton>

                        <Actionbutton action={() => sendThankYouMail(order.orderId, cred)} className={styles.buttonAction}>
                            <Send size={16} />
                            Send takkemail
                        </Actionbutton>
                        

                        
                    </div>

                    <div>
                        <Actionbutton action={() => updateOrderStatus(order.orderId, "completed", cred)} className={styles.buttonAction}>
                            <CircleCheck size={16} />
                            Marker som fullført
                        </Actionbutton>
                        <Actionbutton action={() => deleteOrder(order.orderId, cred)} className={styles.buttonAction}>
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

import type Order from "./../../types/Order"
import styles from "./orderDetails.module.css"

interface orderDetailsProps {
    order: Order;
    showInvoice: (order: Order) => void; 
}

function draftInvoice() {

    const response = fetch("http://localhost:8080/api/fiken")
    


}




function orderDetails({ order, showInvoice }: orderDetailsProps) {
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
                        <button onClick={() => sendThankYouEmail(order.orderId)} className={styles.buttonAction}>Send kvittering</button>
                        <button onClick={() => showInvoice(order.orderId)} className={styles.buttonAction}>Send takkemail</button>
                    </div>
                    <div>
                        <button onClick={() => markAsComplete(order.orderId)} className={styles.buttonAction}>Marker som fullført</button>
                        <button onClick={() => deleteorder(order.orderId)} className={styles.buttonAction}>Slett bestilling</button>
                    </div>
                    

                </div>
            </div>






        </div>
    )
}

export default orderDetails;
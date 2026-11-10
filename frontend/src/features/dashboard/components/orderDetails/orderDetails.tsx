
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
                <div>
                    <button onClick={() => showInvoice(order)}>Faktura utkast</button>
                    <button>Send kvittering</button>
                    <button>Send takkemail</button>
                    <button>Marker som fullført</button>
                    <button>Slett bestilling</button>
                </div>
            </div>






        </div>
    )
}

export default orderDetails;
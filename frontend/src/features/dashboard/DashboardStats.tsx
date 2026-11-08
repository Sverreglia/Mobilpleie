import styles from "./dashBoardStats.module.css";
//Liste med informasjon 
import stats from "./data/stats"

//Komponent
import Stat from "./components/Stat"


import useOrders from "./data/orders"


import OrderCard from "@/features/dashboard/components/orderCard/OrderCard"


function DashBoardStats() {
    
    const { orders, error, loading } = useOrders();
    

    return (
        <>
        
        <header>
            <div>
                <h2>Hei, Sverre</h2>
                <p>Her er oversikten over dine bestillinger.</p>

            </div>

            {/*Notification bell?*/}
            <div>

            </div>
            
        </header>


        <section className={styles.stats}>
            {stats.map((stat) => (
            <Stat 
                key={stat.title}
                {...stat}
            
            />
        
        
        
        
        ))}

        </section>

        <section>
            {orders !== null && orders.map((order) => (
                <OrderCard
                    key={order.orderId}
                    order={order}
                />
            ))}
        </section>
        
        </>
    )

}

export default DashBoardStats
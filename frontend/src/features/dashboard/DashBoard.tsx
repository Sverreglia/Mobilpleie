import styles from "./dashBoard.module.css";
//Liste med informasjon 
import { calculateOrderStats, createStatList } from "./utilities/calculateOrderStats"

//Komponenter
import Stat from "./components/statistick/statistick"
import Sidebar from "./components/sidebar/sidebar"
import sidebarLinks from "./data/sidebarLinks";
import NextOrder from "./components/nextOrder/nextOrder"
import OrderDetails from "./components/orderDetails/orderDetails"
import InvoiceDraft from "./components/invoiceDraft/invoiceDraft"


import useOrders from "./data/orders"
import { useState, useMemo, useEffect} from "react";

import OrderCard from "@/features/dashboard/components/orderCard/OrderCard"

import type Order from "./types/Order"

type DashBoardProps = {
    cred: string;
    logout: ()=>void;
};

function DashBoard({ cred, logout }: DashBoardProps) {
    
    
    const [filter, setFilter] = useState("upcoming");
    const [orderDetails, setOrderDetails] = useState<Order | null>(null);
    const [showInvoiceDraft, setShowInvoiceDraft] = useState<Order | null>(null);

    //Setter border til blå på valgt bestilling for utvidet informasjon

    function closeOrderDetails() {
        setOrderDetails(null);
    }
    //Henter ordre, error varsling og laster inn state
    const { orders, error, loading } = useOrders(cred);

    //Kjører lasteikon uansett i 1 sekund
    const [showLoading, setShowLoading] = useState(true);
    useEffect(() => {
        setTimeout(() => {
            setShowLoading(false);
            console.log(showLoading);
        }, 1000);
    }, []);
    

    const stats = useMemo(() => {
        return createStatList(calculateOrderStats(orders));
    }, [orders]);
    
    
    const filteredOrders = filterOrder();
    const nextOrder = filterOrder("upcoming")[0] ?? null;

    function filterOrder(status = filter) {
        return orders
            .filter(order =>
                status === "all" || order.orderStatus === status
            )
            .slice()
            .sort((a, b) => {
                const dateA = new Date(a.appointmentAt).getTime();
                const dateB = new Date(b.appointmentAt).getTime();

                if (status === "completed" || status === "cancelled" || status === "all") {
                    return dateB - dateA;
                }

                return dateA - dateB;
            });
    }


    

    


    
    

    return (
        
        <>
            
            <main className={styles.body}>
                <div className={styles.sidebarWrapper}>
                    <Sidebar
                    links={sidebarLinks}
                    logout={logout}
                    
                    />
                </div>
                
                {/* <header>
                    <div>
                        <h2>Hei, Sverre</h2>
                        <p>Her er oversikten over dine bestillinger.</p>

                    </div>

                    
                    <div>

                    </div>
                    
                </header> */}

                <section>

                    <section className={styles.stats}>
                        {stats.map((stat) => (
                            <Stat 
                                key={stat.title}
                                {...stat}
                            
                            />
                        ))}
                    </section>



                    <section className={styles.overview_container}>
                    {showInvoiceDraft === null ? (
                        <>
                            <section className={styles.ordersContainer}>
                                <header className={styles.headerButtons}>
                                    <button
                                        className={`${styles.filterButton} ${filter === "all" ? styles.buttonActive : ""}`}
                                        onClick={() => setFilter("all")}
                                    >
                                        Alle
                                    </button>

                                    <button
                                        className={`${styles.filterButton} ${filter === "upcoming" ? styles.buttonActive : ""}`}
                                        onClick={() => setFilter("upcoming")}
                                    >
                                        Kommende
                                    </button>

                                    <button
                                        className={`${styles.filterButton} ${filter === "completed" ? styles.buttonActive : ""}`}
                                        onClick={() => setFilter("completed")}
                                    >
                                        Fullførte
                                    </button>

                                    <button
                                        className={`${styles.filterButton} ${filter === "cancelled" ? styles.buttonActive : ""}`}
                                        onClick={() => setFilter("cancelled")}
                                    >
                                        Avbestilte
                                    </button>

                                    {/*Senere implementering*/}
                                    {/* <button
                                        className={`${styles.filterButton} ${filter === "new" ? styles.buttonActive : ""}`}
                                        onClick={() => setFilter("new")}
                                    >
                                        +Ny bestilling
                                    </button> */}
                                </header>

                                <div>
                                    {loading ? (
                                        <h1>Laster inn...</h1>
                                    ) : error ? (
                                        <h1>Kunne ikke laste inn bestillingene.</h1>
                                    ) : (
                                        filteredOrders.map((order) => (
                                            
                                            <OrderCard
                                                key={order.orderId}

                                                order={order}
                                                //Sender inn funksjon som oppdaterer aktiv ordre til valgt ordre, samt setter blå ramme rundt
                                                setOrderDetails={setOrderDetails}
                                                orderDetails={orderDetails}
                                            />
                                        ))
                                    )}
                                    
                                </div>
                            </section>
                                    
                            <section className={styles.orderContainerMobile}>
                                {orderDetails ? (
                                    <OrderDetails
                                        order={orderDetails}
                                        
                                        showInvoice={setShowInvoiceDraft}
                                        cred={cred}
                                        date={orderDetails.appointmentAt}
                                        closeMobile={closeOrderDetails}
                                    />
                                ) : (
                                    <NextOrder
                                        order={nextOrder}
                                        showOrder={setOrderDetails}
                                    />
                                )}
                            </section>
                        </>
                        ) : (
                            <InvoiceDraft 
                            order={showInvoiceDraft}
                            hideInvoice={() => setShowInvoiceDraft(null)}
                            cred={cred}
                            />
                            
                        )}
                    </section>

                </section>
        
        </main>
        
        
            
        
        
        
        </>
    )

}

export default DashBoard
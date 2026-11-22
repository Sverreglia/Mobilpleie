import styles from "./dashBoardStats.module.css";
//Liste med informasjon 
import { calculateOrderStats, createStatList } from "./utilities/calculateOrderStats"

//Komponenter
import Stat from "./components/statistick/statistick"
import Sidebar from "./components/sidebar/sidebar"
import NextOrder from "./components/nextOrder/nextOrder"
import OrderDetails from "./components/orderDetails/orderDetails"
import InvoiceDraft from "./components/invoiceDraft/invoiceDraft"


import useOrders from "./data/orders"
import { useState, useMemo, useEffect} from "react";

import OrderCard from "@/features/dashboard/components/orderCard/OrderCard"

import type Order from "./types/Order"

type DashBoardStatsProps = {
    cred: string;
};

function DashBoardStats({ cred }: DashBoardStatsProps) {
    
    
    const [filter, setFilter] = useState("upcoming");
    const [orderDetails, setOrderDetails] = useState<Order | null>(null);
    const [showInvoiceDraft, setShowInvoiceDraft] = useState<Order | null>(null);

    //Setter border til blå på valgt bestilling for utvidet informasjon
    const [activeOrderId, setActiveOrderId] = useState<number | null>(null);

    function closeOrderDetails() {
        setOrderDetails(null);
        setActiveOrderId(null);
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

    function filterOrder() {
        let filtered;
        if (filter == "all") {
            filtered = orders;

        } else {
            filtered = orders.filter((order) => order.orderStatus == filter)

        }

            return filtered.sort((b,a) =>
                new Date(a.appointmentAt).getTime() -
                new Date(b.appointmentAt).getTime())
         
    }


    

    


    
    

    return (
        
        <>
            
            <div className={styles.body}>
                <div className={styles.sidebarWrapper}>
                    <Sidebar/>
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

                                    <button
                                        className={`${styles.filterButton} ${filter === "new" ? styles.buttonActive : ""}`}
                                        onClick={() => setFilter("new")}
                                    >
                                        +Ny bestilling
                                    </button>
                                </header>

                                <div>
                                    {loading ? (
                                        <h1>Laster inn...</h1>
                                    ) : error ? (
                                        <h1>Kunne ikke laste inn bestillingene.</h1>
                                    ) : (
                                        filteredOrders.map((order) => (
                                            
                                            <OrderCard
                                           
                                                closeOrderDetails={closeOrderDetails}
                                                key={order.orderId}
                                                order={order}
                                                setOrderDetails={setOrderDetails}
                                                setShowInvoiceDraft={setShowInvoiceDraft}
                                                cred={cred}
                                                activeOrderId={activeOrderId}
                                                setActiveOrderId={setActiveOrderId}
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
                                        formattedDate={new Intl.DateTimeFormat("nb-NO", {
                                            weekday: "long",
                                            day: "numeric",
                                            month: "long",
                                            hour: "2-digit",
                                            minute: "2-digit",
                                            timeZone: "Europe/Oslo"
                                        }).format(new Date(orderDetails.appointmentAt))}
                                        closeMobile={closeOrderDetails}
                                    />
                                ) : (
                                    <NextOrder
                                        order={filteredOrders[0]}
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
        
        </div>
        
        
            
        
        
        
        </>
    )

}

export default DashBoardStats
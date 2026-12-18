import { useOutletContext } from "react-router-dom";

import type Order from "@/features/dashboard/types/Order";
import Overview from "@/features/myPage/components/overview/Overview";
import OrderButton from "@/components/orderButton/OrderButton";
import sidebarLinks from "./sidebarLinks";

import styles from "./styles.module.css";

type OutletContext = {
    orders: Order[];
};

export default function MyPage() {
    const { orders } = useOutletContext<OutletContext>();

    return (
        <>
            <div className={styles.header}>
                <h2 className={styles.h2}>Hei Lee</h2>
                <OrderButton />
            </div>

            <Overview
                order={orders[0]}
                homeLink={sidebarLinks.home.path}
                historyLink={sidebarLinks.history.path}
                profileLink={sidebarLinks.profile.path}
                carsLink={sidebarLinks.cars.path}
                planLink={sidebarLinks.plan.path}
            />

            <p>Du har {orders.length} ordre.</p>
        </>
    );
}
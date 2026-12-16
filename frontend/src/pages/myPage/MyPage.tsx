import Overview from "@/features/myPage/components/overview/Overview";
import OrderButton from "@/components/orderButton/OrderButton";
import sidebarLinks from "./sidebarLinks";

import styles from "./styles.module.css";

export default function MyPage() {
    return (
        <>
            <div className={styles.header}>
                <h2 className={styles.h2}>Hei Lee</h2>
                <OrderButton />
            </div>

            <Overview
                homeLink={sidebarLinks.home.path}
                historyLink={sidebarLinks.history.path}
                profileLink={sidebarLinks.history.path}
                carsLink={sidebarLinks.history.path}
                planLink={sidebarLinks.plan.path

                }
            />
        </>
    );
}
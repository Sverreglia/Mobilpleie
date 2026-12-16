import Overview from "@/features/myPage/components/overview/Overview";
import OrderButton from "@/components/orderButton/OrderButton";

import styles from "./styles.module.css";

export default function MyPage() {
    return (
        <>
            <div className={styles.header}>
                <h2 className={styles.h2}>Hei Lee</h2>
                <OrderButton />
            </div>

            <Overview
                showHistory={() => {
                    console.log("hei");
                }}
            />
        </>
    );
}
import OrderButton from "@/components/orderButton/OrderButton";
import styles from "./callToAction.module.css";

export default function callToAction() {
    return (
        <>
            <section className={styles.section}>
                <p className={styles.p}>Klar for en ren bil?</p>
                <OrderButton/>
            </section>
            
        </>
    )
}
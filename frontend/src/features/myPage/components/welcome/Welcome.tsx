import styles from "./styles.module.css";
import { Star } from "lucide-react";

interface props {
    customerName: string;

}

export default function Welcome({customerName}: props) {
    return (
        <>

        <div className={styles.container}>
            <div>
                <small className={styles.small}>God kveld</small>
                <h2 className={styles.h2}>{customerName}</h2>
                <span className={styles.loyalityBadge}><Star fill="black"/>Gull-kunde</span>
                <span className={styles.span}>Kunde siden september 2026</span>
            </div>

             <div className={styles.badge}>
                <small className={styles.small}>Penger spart</small>
                <h2 className={styles.h2}>KR 900.00</h2>
                <span></span>
            </div>
        </div>
            

           
        
        
        </>
    )
}
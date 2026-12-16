import styles from "./mobileBottomBar.module.css";
import { CalendarDays, Phone } from "lucide-react";
import { Link } from "react-router-dom"


export default function MobileBottomBar() {
    return (
        <div className={styles.container}>
            <div>
                <Phone color="white"/>
                <a href="tel:95404989">954-04-989</a>
            </div>

            <div>
                
                <CalendarDays color="white"/>
                <Link to="/bestill">Bestill Nå</Link>

            </div>
        </div>
    )
}
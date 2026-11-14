
import styles from "./sidebar.module.css";
import {
    House,
    Mail,
    CalendarDays,
    Users,
    ChartNoAxesCombined,
    Package
} from "lucide-react";

function Sidebar() {
    return (
        <aside className={styles.sidebar}>

            <div className={styles.logo}>
                {/* Sett inn logoen din her */}
                <img src="/images/logo/mobilpleielogo.png" alt="Mobilpleie" />
            </div>

            <nav className={styles.nav}>

                <button className={`${styles.navItem} ${styles.active}`}>
                    <House />
                    <span>Bestillinger</span>
                </button>

                {/*Knapper under er til videre utvikling */}

                {/* <button className={styles.navItem}>
                    <Mail />
                    <span>Meldinger</span>
                </button>

                <button className={styles.navItem}>
                    <CalendarDays />
                    <span>Kalender</span>
                </button>

                <button className={styles.navItem}>
                    <Users />
                    <span>Kunder</span>
                </button>

                <button className={styles.navItem}>
                    <ChartNoAxesCombined />
                    <span>Statistikk</span>
                </button>

                <button className={styles.navItem}>
                    <Package />
                    <span>Lager</span>
                </button> */}

            </nav>
        </aside>
    );
}

export default Sidebar;


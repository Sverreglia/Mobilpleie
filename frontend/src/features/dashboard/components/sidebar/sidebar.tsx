
import styles from "./sidebar.module.css";
import {
    House,
    // Mail,
    // CalendarDays,
    // Users,
    // ChartNoAxesCombined,
    // Package
} from "lucide-react";

//Kan enten definere interfacec slik, eller hardkode slik det er gjort i props
// interface SidebarLink {
//     title: string;
//     path: string;
// }

interface props {
    links: {
        title: string;
        path: string;
    }[];
}

import logo from "@/assets/images/logo/mobilpleielogo.png"

function Sidebar() {
    return (
        <aside className={styles.sidebar}>

            <div className={styles.logo}>
                {/* Sett inn logoen din her */}
                <img src={logo}/>
            </div>

            <nav className={styles.nav}>

                <button className={`${styles.navItem} ${styles.active}`}>
                    <House />
                    <span>Bestillinger</span>
                </button>

                <button className={`${styles.navItem} ${styles.active}`}>
                    <House />
                    <span>Kunder</span>
                </button>


                <button className={`${styles.navItem} ${styles.active}`}>
                    <House />
                    <span>Vedlikehold</span>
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


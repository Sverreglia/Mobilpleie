
import styles from "./sidebar.module.css";
import { LogOut, type LucideIcon } from "lucide-react";
import { NavLink } from "react-router-dom";



//Kan enten definere interfacec slik, eller hardkode slik det er gjort i props
// interface SidebarLink {
//     title: string;
//     path: string;
// }

interface props {
    links: {
        title: string;
        path: string;
        icon: LucideIcon;
        end: boolean;
    }[];
    logout: ()=>void;
}

import logo from "@/assets/images/logo/mobilpleielogo.png"

function Sidebar({links, logout}: props) {
    return (
        <aside className={styles.sidebar}>

            <div className={styles.logo}>
                {/* Sett inn logoen din her */}
                <img src={logo}/>
            </div>

            <nav className={styles.nav}>
                {links.map((link)=> (
                    <NavLink key={link.path} end={link.end} to={link.path} className={({ isActive }) =>
            `${styles.navItem} ${isActive ? styles.active : ""}`
        }>
                        <link.icon />
                        <span>{link.title}</span>
                    </NavLink>

                    
                ))}
                <button className={`${styles.navItem} ${styles.active}`} onClick={logout}>
                    <LogOut/>Logg ut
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


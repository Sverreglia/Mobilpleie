import styles from "./about.module.css"
import headerImage from "@/assets/images/homepage/foaming.jpg"
import Badge from "@/components/pageHeader/badge/Badge"
import OrderButton from "@/components/orderButton/OrderButton"

import { BadgeCheck, Star, CalendarCheck } from "lucide-react"


import WhoIsMobilpleie from "@/features/aboutPage/components/whoIsMobilpleie/WhoIsMobilpleie"
export default function About() {
    return (
        <>
            <main className={styles.main}>
                <section className={styles.section}>
                    <div className={styles.header}>
                        <img src={headerImage}></img>
                    </div>
                    <div className={styles.headerText}>
                        <Badge
                        title={"Skien, Telemark"}
                        />

                        <h1>Om <span className={styles.mobilpleie}>Mobilpleie</span></h1>
                        <p>Profesjonell bilpleie, levert hjem til deg. Vi setter kvalitet, pålitelighet og god kundeservice først.</p>

                        <OrderButton/>

                    </div>
                    <div className={styles.stripe}><span>Mobil bilpleie</span></div>
                    <div className={styles.badgeContainer}>
                        <div className={styles.badge}>
                            <BadgeCheck color="var(--color)" size={60} className={styles.badgeIcon}/>
                            <span>Godkjent av arbeidstilsynet</span>
                        </div>
                        <div className={styles.badge}>
                            <CalendarCheck color="var(--color)" size={60} className={styles.badgeIcon}/>
                            <span>Online booking</span>
                        </div>
                        <div className={styles.badge}>
                            <Star color="var(--color)" size={60} className={styles.badgeIcon}/>
                            <span>5 Stjerner</span>
                        </div>
                    </div>
                    
                
                </section>
                

                <WhoIsMobilpleie/>
            </main>

        </>
    )
}
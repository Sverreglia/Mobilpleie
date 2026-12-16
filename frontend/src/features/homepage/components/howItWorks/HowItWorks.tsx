import styles from "./howItWorks.module.css";


import sprayBottle from "@/assets/images/icons/spray-bottle.png";
import rate from "@/assets/images/icons/rate.png";
import touch from "@/assets/images/icons/touch.png";


export default function HowItWorks() {
    return (
        <>
            <section className={styles.section}>
                <p className={styles.subtitle}>Hvordan fungerer det?</p>
                <h2 className={styles.title} >Mobil bilpleie gjennom <span>3 enkle steg</span></h2>

                <div className={styles.steps}>
                    <div className={styles.stepContainer}>
                    <img src={touch}></img>
                    <p>
                        Du tar enkelt kontakt via booking eller kontaktskjema.
                    </p>
                    </div>

                    <div className={styles.stepContainer}>
                        <img src={sprayBottle}></img>
                        <p>
                            Vi kommer til deg med nødvendig utstyr og shiner bilen din.
                        </p>
                    </div>

                    <div className={styles.stepContainer}>
                        <img src={rate}></img>
                        <p>
                            Vi forsikrer oss at du er 100% fornøyd.
                        </p>
                    </div>
                </div>
                
            </section>
            
        </>
    )
} 
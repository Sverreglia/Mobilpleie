import OrderButton from "@/components/orderButton/OrderButton";
import styles from "./interiorExteriorDetailing.module.css";
import foaming from "@/assets/images/homepage/foaming.jpg"


export default function InteriorExteriorDetailing() {
    return (
        <>
            <section className={styles.section}>
                <div className={styles.textContainer}>
                    <h2 className={styles.title}>
                        Interiør & Eksteriør Bilpleie
                    </h2>
                    <p className={styles.text}>
                        Din tid er verdifull. Vår mobil bilpleie er utviklet for å komme hjem til deg. Vi tilbyr detaljert innvendig og utvendig bilpleie, profesjonell maskinpolering og vedlikeholdsplaner. Bedriften er godkjent av arbeidstilsynet og drives av meg, Sverre Gulløy Lia.
                    </p>
                    <div className={styles.orderButton}>
                        <OrderButton/>
                    </div>
                    
                </div>


                <div className={styles.imageContainer}>
                    <img src={foaming}></img>
                </div>
            </section>
            
        
        
        </>
    )
}
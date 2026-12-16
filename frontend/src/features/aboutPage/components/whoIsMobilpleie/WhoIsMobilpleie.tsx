import styles from "./whoIsMobilpleie.module.css"
import image from "@/assets/images/homepage/foaming.jpg"

export default function WhoIsMobilpleie() {
    return (
        <section className={styles.section}>
            <div className={styles.imageContainer}>
                <img className={styles.image} src={image}></img>

            </div>

            <div className={styles.textContainer}>
                <span className={styles.badge}>Om oss</span>
                <h2>Kvalitet <span>levert</span> hjem til deg</h2>
                <p>Mobilpleie drives av meg, Sverre Gulløy Lia. Med profesjonell erfaring fra over 100 vaskede og polerte biler leverer jeg bilpleie med fokus på kvalitet, detaljer og god service – hjemme hos deg. Med et moderne og brukervennlig bookingsystem er det enkelt å bestille time, når det passer deg. Målet er å gjøre profesjonell bilpleie både tilgjengelig og bekymringsfri, med et resultat du kan være 100 % fornøyd med.

                Med 5 stjerner på Google kan du stole på at vi leverer shinen til deg.</p>
            </div>

            
        </section>
    )
}
import styles from "./WhyChooseUs.module.css";
import image from "@/assets/images/pricing/ceramic.jpg"
import OrderButton from "@/components/orderButton/OrderButton"

export default function WhyChooseUs() {
    return (
        <section className={styles.section}>

            <div className={styles.textContainer}>
                <h2 className={styles.h2}>Hvorfor velge oss?</h2>
                <h1 className={styles.h1}>Profesjonell bilpleie levert på døren</h1>

                <p>
                    Drømmer du om en ren, skinnende og godt beskyttet bil? Med vår mobil bilpleie får du profesjonell behandling rett utenfor døren. Du slipper å levere bilen, vi leverer shinen til deg!
                </p>
                <br></br>
                <p>
                    Book en uforpliktende time via vårt bookingsystem, kontaktskjema eller ta kontakt på 954 04 989. Din erfarne bilpleier møter opp med alt nødvendig utstyr. Det eneste vi trenger, er tilgang til vann og strøm.
                </p>

                <OrderButton/>

            </div>



            <div className={styles.imageContainer}>
                <img src={image} className={styles.img}></img>
                <div className={styles.shine}></div>
            </div>

        </section>

    )
}
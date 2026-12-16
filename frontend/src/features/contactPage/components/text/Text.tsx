import styles from "./styles.module.css";
import { Phone, Mail } from "lucide-react";

export default function Text() {
    return (
        <>
            <div className={styles.container}>
                <h1>Ta kontakt med oss</h1>
                <p>Ønsker du en skreddersydd bilpleie pakke? Har du andre spørsmål? Ikke nøl med å ta kontakt! Du kan enkelt nå oss via kontaktskjemaet. Vi hjelper deg gjerne med å finne ut hvilken type bilpleie som passer best for din bil.
                    Vi svarer så fort som mulig.
                    
                    
                </p>
                <div className={styles.contactContainer}>
                    <Phone color="var(--color)"/><span>954 04 989</span>

                </div>
                <div className={styles.contactContainer}>
                    <Mail color="var(--color)"/><span>kontakt@mobilpleie.no  </span>
                </div>
                 
            </div>
        
        
        </>
    )
}
import styles from "./styles.module.css"

import ContactForm from "@/features/contactPage/components/contactForm/Contactform";
import Text from "@/features/contactPage/components/text/Text"


export default function Contact() {
    return (
        <>
            <main className={styles.main}>

                <Text/>
                <ContactForm/>
            </main>
            
        
        
        </>
    )
}
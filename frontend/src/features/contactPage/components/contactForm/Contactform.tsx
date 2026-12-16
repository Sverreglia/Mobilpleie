
import styles from "./styles.module.css";
import Input from "@/components/input/Input";
import { ArrowRight } from "lucide-react";

export default function ContactForm() {
  return (
    <div className={styles.formContainer}>
      <form className={styles.form}>
        <div className={styles.formHeader}>
          <span className={styles.line}></span>
          <h2>Kontakt oss</h2>
          <p>
            Fyll ut informasjonen, så tar vi kontakt
            med deg så fort som mulig.
          </p>
        </div>
        <div className={styles.inputContainer}>
            <Input
          inputText="Navn *"
          placeholder="Ditt navn"
          required={true}
          name="name"
          
          />

        <Input
          inputText="Telefon *"
          placeholder="Telefon"
          required={true}
          name="phone"
          
          />

        

        <Input
          inputText="Melding *"
          placeholder="Ditt navn"
          required={true}
          name="message"
          
          />
        </div>

        

        <button type="submit" className={styles.submitButton}>
          Send melding <ArrowRight/>
        </button>

        <p className={styles.formFooter}>
          Vi svarer vanligvis iløpet av dagen.
        </p>
      </form>
    </div>
  );
}

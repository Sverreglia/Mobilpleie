
import styles from "./bookingSuccess.module.css";

function BookingSuccess() {
  return (
    <main className={styles.bookingSuccess}>
      <section className={styles.successCard}>
        <div className={styles.successContent}>
          <div className={styles.successIcon}>
            <img className={styles.logo} src="/images/logo/mobilpleielogo.png"></img>
          </div>

          <span className={styles.badge}>
            Bestilling fullført
          </span>

          <h1>
            Takk for din <span>bestillingen!</span>
          </h1>

          <p className={styles.lead}>
            Vi har mottatt bestillingen din. Du vil snart motta
            en bekreftelse på e-post med mer informasjon.
          </p>

          <div className={styles.steps}>
            <div className={styles.step}>
              <div className={styles.icon}>
                <img src="/images/icons/calendarblue.png"/>
              </div>

              <div>
                <h3>Bestillingen er mottatt</h3>
                <p>
                  Vi har registrert bestillingen din.
                </p>
              </div>
            </div>

            <div className={styles.step}>
              <div className={styles.icon}>
                <img src="/images/icons/touch.png"/>
              </div>

              <div>
                <h3>Vi bekrefter tidspunktet</h3>
                <p>
                  Du får bekreftelse så snart vi har gjennomgått bestillingen. Vanligvis innen 1 time.
                </p>
              </div>
            </div>

            <div className={styles.step}>
              <div className={styles.icon}>
                <img src="/images/icons/spray-bottle.png"/>
              </div>

              <div>
                <h3>Vi sees snart!</h3>
                <p>
                    Vi gleder oss til å gi bilen din den pleien den fortjener.
                </p>
              </div>
            </div>
          </div>

          <p className={styles.text}>
            Finner du ikke e-posten? Sjekk søppelpost. Lurer du på noe, ta gjerne kontakt: 954 04 989.
          </p>

          <a href="/" className={styles.btn}>
            Til forsiden →
          </a>
        </div>

        {/* <div className={styles.carImage}>
          <img
            src="/images/logo/mobilpleielogo.png"
            alt="Bil"
          />
        </div> */}
      </section>
    </main>
  );
}

export default BookingSuccess;

//Style
import navigation from '@/data/navigation';

//Data
import styles from "./Footer.module.css";






function Footer() {
    return (
        <footer className={styles.footer}>

            <div className={`${styles['footer-container']} ${styles['footer-top']}`}>
                <img className="logo" src="/images/logo/mobilpleielogo-svarthvitt.png"></img>
                
                <div>
                    
                    <div className={styles['footer-button']}>
                        <a>Bestill bilpleie</a>
                    </div>
                    
                    <div className={styles['footer-button']}>
                        <a>Anmeldelser</a>
                    </div>

                </div>
            </div>

            <div className={`${styles['footer-container']} ${styles['footer-middle']}`}>
                <div>
                    <h2>KONTAKT</h2>
                    <ul>
                        <li>954 04 989</li>
                        <li>Kontaktskjema</li>
                        <li>kontakt@mobilpleie.no</li>
                    </ul>
                </div>


                <div>
                    <h2>NAVIGERING</h2>
                    <ul>
                        {navigation.map((item) => (
                            <li key={item.href}><a href={item.href}>{item.label}</a></li>
                        ))}                     
                        
                        
                        
                    </ul>
                </div>


                <div>
                    <h2>OMRÅDER</h2>
                    <ul>
                        <li>954 04 989</li>
                        <li>Kontaktskjema</li>
                        <li>kontakt@mobilpleie.no</li>
                    </ul>
                </div>


                <div>
                    <h2>SOSIAL</h2>
                    <ul>
                        <li>954 04 989</li>
                        <li>Kontaktskjema</li>
                        <li>kontakt@mobilpleie.no</li>
                    </ul>
                </div>


                 

            </div>

            <div className={`${styles['footer-container']} ${styles['footer-button']}`}>
                <a>Logg inn</a>
            </div>



            <div className={`${styles['footer-container']} ${styles['footer-button']}`}>
                <p>Lia Mobilpleie © 2026</p>
            </div>

        




        </footer>





    );
}

export default Footer;
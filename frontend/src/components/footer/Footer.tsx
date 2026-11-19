
import {navigation} from '@/data/navigation';

import styles from './Footer.module.css';

import logoWhite from "@/assets/images/logo/mobilpleielogo-svarthvitt.png"

//Sørger for at nettsiden ikke lastes på nytt ved klikk på interne lenker 
import { Link } from "react-router-dom";

function Footer() {
    return (
        <footer className={styles.footer}>

            <div className={`${styles['footer-container']} ${styles['footer-top']}`}>
                <img
                    className="logo"
                    src={logoWhite}
                    alt="Mobilpleie"
                />

                <div>
                    
                    <Link to="/bestill/" className={styles['footer-button']}>Bestill bilpleie</Link>
                    

                    
                    <a target="_blank" href="https://www.google.com/search?sca_esv=9e33dd2ec71b771c&sxsrf=AKL5yDhOhjFPOpFpdqVncHaMKSs4n-DorQ:1795093869238&q=mobilpleie&si=AE1YtOqiKPb2pdLXAi8quZ9vbH4aVq_aX8-3H9iFBLpRNK95c6wJ3L9xh4G6dyUFzagxBWYxPPgOvCRM7L3_p9UbmvYWhqZEv8RpX6tGVKy3FGBkVFmDRY4%3D&uds=AE2AFgZMw9nw52AJx8A20Rdliol5F1EtpGJSsdj1SW64pJaRgq79IZkKUCFiAMpCGgu_7f-78HakcenBZoNXJICtVYz7yhVSVoQrC_mDR3pUTMZxwT3xPdk&sa=X&ved=2ahUKEwjv86fjjZSYAxV2HRAIHSfSIkoQ3PALegQIHhAE&biw=1536&bih=826&dpr=1.25#sv=CAESzQEKuQEStgEKd0FERGJXZVk1cGN3LW5VbnJ3NmJLaWRRWkZiNnU0cW4ySkJOUC1LbW5tTDhwa0JiZ2EwaWxqcGZTTWxPRXJmVkZHRl9WcHBvQ3FPUjd0UkpTQVpVaGNMN0dUMzNVajZuaTg4ekllbFNuRkxkTUd4WUNIck14cWo0EhdjdlgtYXJEX0FlU1kxZklQeHRfby1RMBoiQUhOMEU3SFBSazNiU2haU2czR2VoYVFvRjJ3emllT3l6ZxIEODA1MRoBMyoAMAA4AUAAGAAg1-zX1QpKAhAB" className={styles['footer-button']}>Anmeldelser</a>
                    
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
                            <li key={item.href}>
                                <Link to={item.href}>
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h2>OMRÅDER</h2>
                    <ul>
                        <li>Skien</li>
                        <li>Porsgrunn</li>
                    </ul>
                </div>

                <div>
                    <h2>SOSIAL</h2>
                    <ul>
                        <li>
                            <a
                                href="https://www.instagram.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Instagram
                            </a>
                        </li>
                        <li>
                            <a
                                href="https://www.facebook.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Facebook
                            </a>
                        </li>
                    </ul>
                </div>

            </div>

            <div className={`${styles['footer-container']} ${styles['footer-button']}`}>
                <Link to="/admin/" className={styles['footer-button']}>Logg inn</Link>
            </div>

            <div className={`${styles['footer-container']} ${styles['footer-button']}`}>
                <p>Lia Mobilpleie © 2026</p>
            </div>

        </footer>
    );
}

export default Footer;

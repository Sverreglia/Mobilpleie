
import {navigation, admin} from '@/data/navigation';

import styles from './Footer.module.css';

function Footer() {
    return (
        <footer className={styles.footer}>

            <div className={`${styles['footer-container']} ${styles['footer-top']}`}>
                <img
                    className="logo"
                    src="/images/logo/mobilpleielogo-svarthvitt.png"
                    alt="Mobilpleie"
                />

                <div>
                    
                    <a className={styles['footer-button']} href="/bestilling">Bestill bilpleie</a>
                    

                    
                    <a className={styles['footer-button']} href="/anmeldelser">Anmeldelser</a>
                    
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
                                <a href={item.href}>
                                    {item.label}
                                </a>
                            </li>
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
                <a href={admin.href}>Logg inn</a>
            </div>

            <div className={`${styles['footer-container']} ${styles['footer-button']}`}>
                <p>Lia Mobilpleie © 2026</p>
            </div>

        </footer>
    );
}

export default Footer;

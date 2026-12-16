import styles from "./VideoSection.module.css"
import video from "@/assets/videos/detailingprocess.mp4"
import { Link } from "react-router-dom";
import {Phone} from "lucide-react";

export default function VideoSection() {
    return (
        <section className={styles.videoContainer}>
                <video className={styles.video} autoPlay muted loop playsInline>
                    <source
                        src={video}
                        type="video/mp4"
                    />
                </video>    

                <div className={styles.videoOverlay}></div>

                <div className={styles.videoText}>
                    <h1>MOBIL <span>BILPLEIE</span> I SKIEN</h1>

                    <h2>Eksklusiv bilpleie, utført i komforten av din egen oppkjørsel.</h2>

                    <div className={styles.videoTextButtons}>
                        <Link to="/bestill">Bestill bilpleie</Link>
                        <a href="tel:95404989"><Phone/> Ring oss</a>
                    </div>

                    <a className={styles.reviewsContainer} target="_blank" rel="noopener noreferrer" href="https://www.google.com/search?sca_esv=61037594d5c89259&sxsrf=AKL5yDi4FXUwnySsDH0sAWNh9VwnsLX0vw:1795045059776&q=mobilpleie&si=AE1YtOqiKPb2pdLXAi8quZ9vbH4aVq_aX8-3H9iFBLpRNK95c6wJ3L9xh4G6dyUFzagxBWYxPPgOvCRM7L3_p9UbmvYWhqZEv8RpX6tGVKy3FGBkVFmDRY4%3D&uds=AE2AFgZMw9nw52AJx8A20Rdliol5F1EtpGJSsdj1SW64pJaRgq79IZkKUCFiAMpCGgu_7f-78HakcenBZoNXJICtVYz7yhVSVoQrC_mDR3pUTMZxwT3xPdk&sa=X&ved=2ahUKEwiv5ZL515KYAxUyPhAIHZJON-YQ3PALegQIMxAF&biw=1536&bih=826&dpr=1.25" >
                        <img src="/images/icons/googleReview.png" alt="Google" className={styles.googleIcon} />
                        <img src="/images/icons/rating.png" alt="5 stjerner" className={styles.ratingIcon} />
                        <p>5.0 | 28 Anmeldelser</p>
                    </a>
                </div>
            </section>
    )
}
            
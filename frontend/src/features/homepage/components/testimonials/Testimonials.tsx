
"use client";

import { useEffect } from "react";
import styles from "./testimonials.module.css";

export default function Testimonials() {

    useEffect(() => {
        const script = document.createElement("script");

        script.id = "shapo-embed-js";
        script.src = "https://cdn.shapo.io/js/embed.js";
        script.type = "text/javascript";
        script.defer = true;

        document.body.appendChild(script);

        return () => {
            script.remove();
        };
    }, []);

    return (
        <section className={styles.section}>
            {/* <h2>
                Kundeomtaler
            </h2> */}

            <div className={styles.imageSliderContainer}>
                
            </div>

            <div className={styles.reviews}>
                <div id="shapo-widget-8b0c4187c36e0d0f879d"></div>
            </div>
        </section>
    );
}

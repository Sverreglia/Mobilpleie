import styles from "./serviceContainer.module.css";
import type Service from "@/data/Service";
import { CircleCheck } from "lucide-react";


function ServiceContainer({
    service, 
    onSelect 
}:  {
    service: Service;
    onSelect: () => void;
}
    
) {
    return (
    
        
        <article className={styles.serviceCard}>

            {/* Bilde og tjenestenavn */}
                <header className={styles.serviceHeader}>
                    <img
                        src={service.imagePath}
                        alt="Innvendig vask av bil"
                        className={styles.serviceImage}
                    />

                    <h2>{service.name}</h2>
                </header>

                {/* Pris og varighet */}
                <section className={styles.serviceInfo}>
                    <p className={styles.price}>Fra {service.cost.size.mellomstor.price},-</p>
                    <p className={styles.duration}>Ca. {service.cost.size.mellomstor.duration} timer</p>
                </section>

                {/* Hva som er inkludert */}
                <section className={styles.serviceIncludes}>
                    <ul>
                        {service.keypoints.map((keypoint) => (
                            <li key={keypoint}>
                                <CircleCheck size={20} className={styles.checkIcon} />
                                {keypoint}
                            </li>
                        ))}
                    </ul>
                </section>

                {/* Velg tjeneste */}
                <button
                    type="button"
                    className={styles.selectButton}
                    onClick={onSelect}
                    
                >
                    Velg tjeneste
                </button>

        </article>
    
    
    
    
    
    
    );
}

export default ServiceContainer;
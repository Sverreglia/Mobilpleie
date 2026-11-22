
import styles from "./additionalService.module.css";
import type Service from "@/data/Service";
import { Check, SparklesIcon } from "lucide-react";

type carSize = "liten" | "mellomstor" | "stor";
interface AdditionalServiceProps {
    service: Service;
    size: carSize;
    OnClick: () => void;
    selected: boolean;
}


export default function AdditionalService({
    service,
    size,
    OnClick,
    selected
}: AdditionalServiceProps) {
    return (
        <div
            onClick={OnClick}
            className={`${styles.container} ${selected ? styles.selected : ""}`}
        >
            <div className={styles.image}>
                <SparklesIcon/>
            </div>

            <div className={styles.text}>
                <h3>{service.name}</h3>
                <p>{service.description}</p>
            </div>

            <div className={styles.price}>
                <h3>
                    {service.cost.size[size].price},-
                </h3>

                {selected && (
                    <span className={styles.selectedLabel}>
                        <Check size={16} />
                        Valgt
                    </span>
                )}
            </div>

            <div className={styles.checkbox}>
                {selected && <Check size={18} />}
            </div>
        </div>
    );
}

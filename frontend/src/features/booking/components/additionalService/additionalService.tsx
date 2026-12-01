
import styles from "./additionalService.module.css";
import type additionalService from "@/data/additionalService";
import { Check, Armchair, ShieldCheck, Sparkles, Waves, SprayCan, Cog, Lightbulb } from "lucide-react";

interface AdditionalServiceProps {
    service: additionalService;

    //Henter valgt størrelse for å finne riktig pris på tillegstjenesten 
    size: number;

    //Funksjon uten argumenter eller returverdi. I løsningen legger onClick tjenesten til i selectedServices
    OnClick: () => void;

    //Selected avgjør om tjenesten er valgt eller ikke, endrer stylingen
    selected: boolean;
}

const serviceIcons = {
    Armchair,
    ShieldCheck,
    Sparkles,
    SprayCan,
    Waves,
    Cog,
    Lightbulb
    
};


export default function AdditionalService({service, size, OnClick, selected}: AdditionalServiceProps) {
    const Icon = serviceIcons[
        service.icon as keyof typeof serviceIcons
    ];
    return (
        <div
            onClick={OnClick}
            className={`${styles.container} ${selected ? styles.selected : ""}`}
        >
            <div className={styles.image}>
                <Icon/>
            </div>

            <div className={styles.text}>
                <h3>{service.name}</h3>
                <p>{service.description}</p>
            </div>

            <div className={styles.price}>
                <h3>
                    {service.cost[size]},-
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

import type { ReactNode } from "react";
import { Car } from "lucide-react";
import styles from "./styles.module.css";

interface SectionHeaderProps {
    icon?: ReactNode;
    title?: string;
    linkText?: string;
    onClick?: () => void;
}

export default function SectionHeader({
    icon = <Car size={22} />,
    title = "Overskrift",
    linkText = "Se alle",
    onClick = () => {},
}: SectionHeaderProps) {
    return (
        <div className={styles.header}>
            <div className={styles.left}>
                <span className={styles.icon}>{icon}</span>
                <h2>{title}</h2>
            </div>

            {linkText && (
                <button onClick={onClick}>
                    {linkText} →
                </button>
            )}
        </div>
    );
}
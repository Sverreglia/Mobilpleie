import type { LucideIcon } from "lucide-react";
import styles from "./statistick.module.css";

interface StatProps {
    title: string;
    value: number;
    icon: LucideIcon | null;
    color: string;
    symbol?: string;
}

function Stat({ title, value, icon: Icon, color, symbol }: StatProps) {
    return (
        <div className={styles.container}>

            <div className={`${styles.icon} ${styles[color]}`}>
                {Icon ? (
                    <Icon size={24} />
                ) : (
                    <span>{symbol}</span>
                )}
            </div>

            <div>
                <p>{title}</p>
                <h2>{value.toLocaleString("nb-NO")}</h2>
            </div>

        </div>
    );
}

export default Stat;
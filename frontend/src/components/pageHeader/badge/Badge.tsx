import styles from "./badge.module.css";
import { MapPin } from "lucide-react";
interface Props {
    title?: string
    icon?: string
}

export default function Badge({ title = "Ikke satt", icon="hei" }: Props ) {
    return (
        <>
            <div className={styles.container}>
                <span>{title}</span>
                <MapPin/>
            </div>
        
        
        </>
    )
}
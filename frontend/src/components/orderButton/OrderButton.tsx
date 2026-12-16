import styles from "./orderButton.module.css";
import { Link } from "react-router-dom";

export default function OrderButton() {
    return (
        <Link to="/bestill" className={styles.link}>
            <h2>Bestill bilpleie</h2>
        </Link>
    )
}
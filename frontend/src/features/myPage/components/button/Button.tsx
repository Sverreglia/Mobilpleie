import { NavLink } from "react-router-dom"
import styles from "./styles.module.css"
import type { ReactElement } from "react"

interface props {
    text: string;
    link: string
}
export default function Button({text, link}: props) {
    const isExternal = link.startsWith("http")

    if (isExternal) {
        return (
            <a href={link} target="_blank" className={styles.container}>
                {text}
            </a>
        ) 
    } else {
        return (
        <NavLink to={link} className={styles.container}>
            {text}
        </NavLink>
    )
    }
    
}
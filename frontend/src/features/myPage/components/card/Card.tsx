import type React from "react";
import styles from "./styles.module.css";
import { type ReactNode } from "react";

interface Props {
    children: ReactNode;
    title: string;
    onClick: () => void;
    buttonText: string;
}

export default function Card({children, title, onClick, buttonText}: Props) {
    return (
        <>
            <div className={styles.container}>  

                <div className={styles.header}>
                   <h2>{title}</h2>
                   <a onClick={onClick}>{buttonText}</a>     
                </div> 

                {/* <div className={styles.childrenContainer}> */}
                    {children}
                {/* </div> */}

                


                


            </div>
        </>
    )
}
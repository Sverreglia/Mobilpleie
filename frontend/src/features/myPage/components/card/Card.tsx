import type React from "react";
import styles from "./styles.module.css";
import { type ReactNode } from "react";
import { NavLink } from "react-router-dom";

interface Props {
    children: ReactNode;
    title: string;
    path: string;
    buttonText: string;
}

export default function Card({children, title, path, buttonText}: Props) {
    return (
        <>
            <div className={styles.container}>  

                <div className={styles.header}>
                   <h2>{title}</h2>
                   <NavLink className={styles.link} to={path}>{buttonText} </NavLink>     
                </div> 

                {/* <div className={styles.childrenContainer}> */}
                    {children}
                {/* </div> */}

                


                


            </div>
        </>
    )
}
import styles from "./styles.module.css";

import logo from "@/assets/images/logo/mobilpleielogo.png"

import { BuildingComplex,  } from "lucide-react";

interface Props {
    businessName: string
    name: string
}

export default function Header({businessName="Dattebayo AS", name="Lee"}: Props) {
    return (
        <>
            <header className={styles.header}>



                <div className={styles.imageContainer}>
                    <img src={logo}></img>
                </div>
                


                <div className={styles.rightContainer}>

                    <div className={styles.businessProfileContainer}>
                        <BuildingComplex/>
                        <span>{businessName}</span>
                    </div>

                    <div className={styles.profileContainer}>
                        
                        <div className={styles.circle}>LT</div>
                        <span>{name}</span>
                    
                    </div>
                </div>
                
                
            </header>
        
        
        
        </>
    )
}
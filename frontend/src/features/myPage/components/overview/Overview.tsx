import Card from "@/features/myPage/components/card/Card";
import styles from "./styles.module.css"
import Welcome from "@/features/myPage/components/welcome/Welcome"
import { Car } from "lucide-react";

interface props {
    showHistory: () => void;
}

export default function Overview({showHistory}: props) {
    return (
        <>
            <div>
                <Welcome/>



            </div>
            <div className={styles.big}>
            <Card
            title={"Neste vask"}
            onClick={showHistory}
            buttonText={"Historikk"}
            children={
                <>
                <div className={styles.container}>
                    <h2>1.janaur 2027</h2>
                    <p>Vedlikeholdsvask</p>
                </div>
                    
                </>
            }
            />


            <Card
            title={"Mine biler"}
            onClick={showHistory}
            buttonText={"Biler"}
            children={
                <>
                <div className={styles.carsContainer}>
                    <a className={styles.carButton}>
                        <p><Car/>2026 Tesla Y</p>
                    
                    
                     </a>
                </div>
                
                    
                </>
            }
            />



            <Card
            title={"Min avtale"}
            onClick={showHistory}
            buttonText={"Se mer"}
            children={
                <>
                <div className={styles.maintanancePlan}>
                    <h2>Utvendig/innvendig vask x3 375kr rabtt</h2>
                </div>
                    
                </>
            }
            />

            </div>
        
        
        
        
        </>
    )
}
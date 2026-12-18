import Card from "@/features/myPage/components/card/Card";
import styles from "./styles.module.css"
import Welcome from "@/features/myPage/components/welcome/Welcome"
import Button from "@/features/myPage/components/button/Button"

import { Car, Star } from "lucide-react";
import type Order from "@/features/dashboard/types/Order";

interface props {
    homeLink: string;
    historyLink: string;
    carsLink: string;
    profileLink: string;
    planLink: string;
    order: Order
}

export default function Overview({historyLink, carsLink, planLink, order}: props) {
    return (
        <>
            <div>
                <Welcome
                customerName={order.customer.name}
                />



            </div>
            <div className={styles.big}>
            <Card
            title={"Neste vask"}
            path={historyLink}
            buttonText={"Historikk"}
            children={
                <>
                <div className={styles.container}>
                    <h2>1.janaur 2027</h2>
                    <p>Vedlikeholdsvask x3</p>
                    <p>Tid: 08:00 - 12:00</p>
                    <p>Sted: Adresse</p>
                </div>
                    
                </>
            }
            />





            <Card
            title={"Min avtale"}
            path={planLink}
            buttonText={"Se mer"}
            children={
                <>
                <div className={styles.maintanancePlan}>
                    <h2>Utvendig/innvendig vask x3 375kr rabtt</h2>
                    
                </div>

                <div>
                    <span className={styles.subtitle}>1 av 3 vask brukt</span>
                    <div
                        className={styles.progressbar}
                        role="progressbar"
                        aria-valuemin={0}
                        aria-valuemax={3}
                        aria-valuenow={1}
                        aria-label="Vask brukt"
                    >    
                    <div className={styles.progressFill} style={{ width: "33.33%" }} />
                    


                </div> 
                <p className={styles.subtleText}>2 vask igjen</p>   
                </div>
                    
                </>
            }
            />


            <Card
            title={"Mine biler"}
            path={carsLink}
            buttonText={"Biler"}
            children={
                <>
                <div className={styles.carsContainer}>
                    <div>

                        <a className={styles.carButton}>
                            <Car/>
                            <small>2026 Tesla Y</small>
                        </a>

                        <a className={styles.carButton}>
                            <Car/>
                            <small>2012 Toyota Proace City</small>
                        </a>

                    </div>
                    
                    <Button
                    text={"+ Legg til bil"}
                    link={carsLink}
                    />

                     
                </div>
                
                    
                </>
            }
            />



            <Card
            title={"Hvordan var vasken?"}
            path={carsLink}
            buttonText=""
            children={
                <>
                    <Star color="var(--color)" fill="var(--color)"/><Star color="var(--color)" fill="var(--color)"/><Star color="var(--color)" fill="var(--color)"/><Star color="var(--color)" fill="var(--color)"/><Star color="var(--color)" fill="var(--color)"/><br></br><br></br>
                        <Button
                        text={"Skriv en anmeldelse"}
                        link={"https://g.page/r/CTm5lwHURlrCEAE/review"}
                        />
                    

                </>
            }
            
            
            
            />



            

            </div>
        
        
        
        
        </>
    )
}
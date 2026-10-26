
import type { SubmitEvent } from "react";
import { useState } from "react";

import type { ChangeEvent } from "react";
import styles from './../styles/OrderForm.module.css';
import { sendBestilling } from "../api/bestillingAPI";
import { checkRegNummer } from "../api/get/checkRegNummer";


function OrderForm() {

    const [carModel, setCarModell] = useState("");
    //Submit event som kjører når bruker trykker på submit
    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {

        //Hindrer at form elementet blir resatt
        event.preventDefault();

        const formData = new FormData(event.currentTarget);
        console.log(Object.fromEntries(formData.entries()));
        //Se bestillingAPI.ts for informasjon 
        await sendBestilling(formData);

    }





    async function handleRegnummerChange(event: ChangeEvent<HTMLInputElement>) {
        let regInput = event.target.value;
        

        if (regInput.length == 7) {
            const data = await checkRegNummer(regInput);
            setCarModell(`${data.merke} ${data.modell}`);

            console.log(data.merke);
            console.log(data.modell);

        }
        


    }


    return (
        <div>

            <form className={styles["form"]} onSubmit={handleSubmit}> 
                <section>
                    {/*Vise tjeneste*/}
                    <div className={styles["order-container"]}>
                        <div>
                            <h2>Tjeneste</h2>
                            <button>Bytt tjeneste</button>
                        </div>

                        
                        <div>
                            {/* Infromasjon om tjenste */}
                            <div>
                                <h2>Utvendig vask</h2>
                                <h2>2000kr</h2>
                            </div>

                            <div>
                                <p>Utvendig vcask som gir et fresht utstende</p>
                                <input type="text" name="products" placeholder="Tjeneste" />
                            </div>

                            <div>
                                {/*Map ut informasjon i diver hva som er inkludert fra en liste*/}
                            </div>



                            {/* Bilstørresle, bruk api reg nummer */}
                            <div>
                                <p>Bilstørrelse</p>
                                <div>

                                </div>
                            </div>

                        </div>
                        

                    </div>


                    {/* Ekstra*/}
                    <div className={styles["order-container"]}>
                        <h2>Ønsker du noe ekstra?</h2>
                        <div>
                            {/* <input></input> */}
                        </div>
                    </div>


                    {/* Kalender*/}

                    <div className={styles["order-container"]}>
                        <h2>Bilinformasjon</h2>
                        <input type="text" name="carModel" placeholder="Bilmodell" className={styles.carModel} value={carModel.toLowerCase()} />

                        <input type="number" name="carSize" placeholder="Bilstørrelse"  />
                        <input type='text' name="plate" placeholder='Reg nummmer' onChange={handleRegnummerChange}></input>

                    </div>

                    <div className={styles["order-container"]}>
                        <h2>Når passer det?</h2>
                        <input type="datetime-local" name="appointmentAt" />
                        
                    </div>

                    <div className={styles["order-container"]}>
                        <h2>Informasjon</h2>
                        <div>

                            

                            {/* Bekreftelser */}
                            

                            {/* Tidspunkt */}
                            

                            {/* Melding */}
                            <input type="text" name="message" placeholder="Melding" />

                            {/* Kunde */}
                            <input type="text" name="name" placeholder="Ola Nordmann" />
                            <input type="text" name="address" placeholder="Eksempelveien 123" />
                            <input type="tel" name="number" placeholder="12345678" />
                            <input type="email" name="email" placeholder="ola@example.com" />

                        </div>
                    </div>

                    <div className={styles["order-container"]}>
                        <h2>Bekreft booking</h2>
                        
                        <input type="checkbox" name="termsAccepted"></input>
                        <input type="checkbox" name="utilitesConfirmed"></input>
                        <input type="submit" value="Send bestilling"></input>
                    </div>



                    
                    
                    
                </section>
    
                

                <section>
                    <div className={styles["order-container"]}>
                        <h2>Oppsumering</h2>
                        <div>
                            <input></input>
                        </div>
                    </div>
                </section>

            </form>

        </div>
        
    )
}





export default OrderForm;
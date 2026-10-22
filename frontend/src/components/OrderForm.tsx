
import type { SubmitEvent } from "react";

import type { ChangeEvent } from "react";
import styles from './../styles/OrderForm.module.css';
import { sendBestilling } from "../api/bestillingAPI";
import { checkRegNummer } from "../api/get/checkRegNummer";


function OrderForm() {

    //Submit event som kjører når bruker trykker på submit
    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {

        //Hindrer at form elementet blir resatt
        event.preventDefault();

        const formData = new FormData(event.currentTarget);
        
        //Se bestillingAPI.ts for informasjon 
        await sendBestilling(formData);

    }





    function handleRegnummerChange(event: ChangeEvent<HTMLInputElement>) {
        let regInput = event.target.value;

        if (regInput.length == 7) {
            checkRegNummer(regInput);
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
                            </div>

                            <div>
                                {/*Map ut informasjon i diver hva som er inkludert fra en liste*/}
                            </div>



                            {/* Bilstørresle, bruk api reg nummer */}
                            <div>
                                <p>Bilstørrelse</p>
                                <div>

                                </div>
                                <input type='text' placeholder='Reg nummmer' onChange={handleRegnummerChange}></input>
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


                    <div className={styles["order-container"]}>
                        <h2>Informasjon</h2>
                        <div>
                            <input type="text" placeholder='Ola Normann'></input>
                            <input type="text" placeholder='Eksempelveien 123'></input>
                            <input type="text" placeholder='123 45 678'></input>
                            <input type="text" placeholder='ola@normann'></input>

                        </div>
                    </div>



                    </div>
                    
                    <input type="submit" value="Send bestilling"></input>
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
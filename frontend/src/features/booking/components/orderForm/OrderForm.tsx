
import type { SubmitEvent } from "react";
import { useState } from "react";

import type { ChangeEvent } from "react";
import styles from './OrderForm.module.css';
import { sendBestilling } from "@/api/post/bestillingAPI";
import { checkRegNummer } from "@/api/get/checkRegNummer";
import services from "@/data/services"

import type Service from "@/data/Service"


import AdditionalService from "../additionalService/additionalService";

interface OrderFormProps {
    onClose: () => void;
    selectedService: Service;
}



function OrderForm({ onClose, selectedService }: OrderFormProps) {
    const [carModel, setCarModell] = useState("");
    const [currentStep, setCurrentStep] = useState(0);
    const [selectedServices, setSelectedService] = useState<number[]>([selectedService.id]);

    function resetSelectedServices() {
        setSelectedService([]);
    }

    {/*Lager en hjelpefunksjkon slik at å sette inn nye id i lista er enklere syntaks. lista må opprettes på nytt for at useState skal fungerer*/}
    function addService(id: number) {
        setSelectedService(prev => [...prev, id]);
    }
    

    const orderSteps = [
        <div className={styles["order-container"]}>
            <div>
                <h2>Tjeneste</h2>
                <button onClick={() => {onClose(); resetSelectedServices();}}>Bytt tjeneste</button>
            </div>

            
            <div>
                {/* Infromasjon om tjenste */}
                <div>
                    <h2 >{selectedService.name}</h2>
                    <h2>{selectedService.cost.size.mellomstor.price},-</h2>
                </div>

                <div>
                    <p>{selectedService.description}</p>

                    {/*Når bruker trykker på flere tjenester, oppdateres denne lista med input*/}
                    {selectedServices?.map((service) => (
                            <input type="hidden" value={service}></input>
                    ))
                        
                    }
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
            

        </div>,


        <div className={styles["order-container"]}>
            <h2>Ønsker du noe ekstra?</h2>
            <div className={styles.additionalServiceContainer}>
                {services.map((service) => (
                    <AdditionalService
                        key={service.id}
                        service={service}
                        size="mellomstor"
                        onClick={() => addService(service.id)}

                        />
                    ))}
                        
                        
                            
                        
                       
            </div>
        </div>,



        <div className={styles["order-container"]}>
            <h2>Bilinformasjon</h2>
            <input type="text" name="carModel" placeholder="Bilmodell" className={styles.carModel} value={carModel.toLowerCase()} onChange={(e) => setCarModell(e.target.value)} />

            <input type="number" name="carSize" placeholder="Bilstørrelse" value="1"  />
            <input type='text' name="plate" placeholder='Reg nummmer' onChange={handleRegnummerChange}></input>

        </div>,

        <div className={styles["order-container"]}>
            <h2>Når passer det?</h2>
            <input type="datetime-local" name="appointmentAt" />
            
        </div>,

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
        </div>,

        <div className={styles["order-container"]}>
            <h2>Bekreft booking</h2>
            <label>
                <input type="checkbox" name="termsAccepted"/>
                Aksepterer du vilkår?

            </label>
            <label>
                <input type="checkbox" name="utilitesConfirmed"/>
                Har du vann og strøm?
            </label>
            
            <input type="submit" value="Send bestilling"></input>
        </div>
    ]

    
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
                    {orderSteps.map((step, index) => (
                        <div
                            key={index}
                            style={{ display: currentStep === index ? "block" : "none" }}
                        >
                            {step}
                        </div>
                    ))}
                    



                    
                    
                    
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
            <button onClick={()=>setCurrentStep(currentStep-1)}>Tilbake</button>

            <button onClick={()=>setCurrentStep(currentStep+1)}>Neste</button>


        </div>
        
    )
}





export default OrderForm;
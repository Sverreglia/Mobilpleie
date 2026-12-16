
import type { SubmitEvent } from "react";
import { useState } from "react";

import type { ChangeEvent } from "react";
import styles from "./OrderForm.module.css";
import { sendBestilling } from "@/api/post/bestillingAPI";
import { checkRegNummer } from "@/api/get/checkRegNummer";
import services from "@/data/services"
import additionalServices from "@/data/additionalServices";
import validateForm from "@/features/booking/utilities/validate"

import SubmitButton from "@/features/dashboard/components/actionButton/SubmitButton/SubmitButton";
import Calendar from "@/features/booking/components/calendar/Calendar"

import Input from "@/components/input/Input"

import {
    // CalendarDays,
    // X,
    // Layers,
    ArrowLeftRight,
    // CarFront,
    ShoppingCart,
    ArrowLeft,
    ArrowRight,
    Circle,
    CircleCheck
} from "lucide-react";


import type Service from "@/data/Service"


import AdditionalService from "../additionalService/additionalService";


import useApiAction from "@/features/dashboard/hooks/useApiAction"; 

interface OrderFormProps {
    onClose: () => void;
    selectedService: Service;
}



function OrderForm({ onClose, selectedService }: OrderFormProps) {
    const [carModel, setCarModell] = useState("");
    const [currentStep, setCurrentStep] = useState(0);
    const [selectedServices, setSelectedService] = useState<number[]>([selectedService.id]);
    const [carSize, setCarSize] = useState(1);
    const [email, setEmail] = useState("Epost ikke satt");
    const [hideCalendar, setHideCalendar] = useState(false);
    const [appointmentAt, setAppointmentAt] = useState("");

    let total = 0;

    

    {/*Lager en hjelpefunksjkon slik at å sette inn nye id i lista er enklere syntaks. lista må opprettes på nytt for at useState skal fungerer*/}
    {/*Dersom bruker trykker flere ganger på samme tjenste blir den toglet av og på*/}
    function addService(id: number) {
        
        if (selectedServices.includes(id)) {
            setSelectedService(prev => prev.filter(item => item !== id));

        } else {
            setSelectedService(prev => [...prev, id]);
        }


    }


    

    {/*Lagrer service objekt absert på valgt hovedtjeneste*/}
    const selectedMainService = services.find(service => service.id === selectedServices[0]);

    {/*Lager en liste med alle mulige tilleggstjenester basert på valgt tjeneste */}
    const availableAdditionalServices = additionalServices.filter(additionalService => 
        additionalService.category === selectedMainService?.additionalServices);

    

    

    for (const id of selectedServices) {
        const service = services.find(service => service.id === id);
        const additionalService = additionalServices.find(service => service.id === id);

        if (service) {
            const mapToId = carSize === 1 ? "mellomstor" : "stor";
            total += service.cost.size[mapToId].price;
        }

        if (additionalService) {
            total += additionalService.cost[carSize];
        }
    }





    


    {/*Beregner total*/}
    
    const { loading, execute } = useApiAction();    
    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
            
            //Hindrer at form elementet blir resatt
            event.preventDefault();

            const formData = new FormData(event.currentTarget);
            console.log(Object.fromEntries(formData.entries()));

            if (validateForm(formData)) {
                const response = await execute(() => 
                sendBestilling(formData)

                
            ) as Response
                if (response.ok) {
                    window.location.href = "/ny/bekreftelse"
                }

            }
            //Se bestillingAPI.ts for informasjon 

        }

    
    {/*Liste med alle steps av bestillingsprosess*/}
    const orderSteps = [
        <div className={styles.orderContainer}>
            <div className={styles.selectedServiceContainer}>
                <h2>Tjeneste</h2>
                <button type="button" className={styles.changeServiceButton} onClick={() => {onClose()}}>
                <ArrowLeftRight size={26}/>
                Bytt tjeneste
                </button>
            </div>

            
            <div>
                {/* Infromasjon om tjenste */}
                <div className={styles.serviceInfo}>
                    <h2 >{selectedService.name}</h2>
                    <h2>{selectedService.cost.size.mellomstor.price} kr</h2>
                </div>

                <div>
                    <p>{selectedService.description}</p>

                    {/*Når bruker trykker på flere tjenester, oppdateres denne lista med input*/}
                    {selectedServices?.map((service) => (
                            <input type="hidden" name="products" value={service}></input>
                    ))
                        
                    }
                </div>

                <div>
                    {/*Map ut informasjon i diver hva som er inkludert fra en liste*/}
                </div>



                {/* Bilstørresle, bruk api reg nummer */}
                {/* <div>
                    <p>Bilstørrelse</p>
                    <div>

                    </div>
                </div> */}

            </div>
            

        </div>,


        <div className={styles.orderContainer}>
            <h2>Ønsker du noe ekstra?</h2>
            <div className={styles.summaryDivider}></div>
            <div className={styles.additionalServiceContainer}>

                {/*Lager en ny liste som inneholder tjenestene utenom valgt tjeneste, mapper gjennom den*/}
                {availableAdditionalServices.map(service => (
                    <AdditionalService
                        key={service.id}
                        service={service}
                        size={carSize}
                        selected={selectedServices.includes(service.id)}
                        // Arrow function brukes for å sende en funksjon som utfører addService med service.id ved klikk,
                        // i stedet for å sende resultatet av funksjonskallet direkte som prop.
                        OnClick={() => addService(service.id)}
                    />
                ))}
                        
                        
                            
                        
                       
            </div>
        </div>,



        <div className={styles.orderContainer}>
            <h2>Bilinformasjon</h2>
            <div className={styles.summaryDivider}></div>
            <p>Skriv registreringsnummer for å fylle ut informasjon</p>
            <Input 
            required={true} 
            inputText="Regnummer" 
            type="text" name="plate" 
            placeholder="Reg nummmer" 
            maxLength={7} 
            onChange={handleRegnummerChange}/>

            <Input 
            type="text" 
            name="carModel" 
            placeholder="Bilmodell *" 
            value={carModel.toLowerCase()} 
            onChange={(e) => setCarModell(e.target.value)} 

            inputText="Modell"
            required={true}
            />

            
            
            <label>
                <select
                    name="carSize"
                    value={carSize}
                    onChange={(e) => setCarSize(Number(e.target.value))}
                >
                    <option value={1}>Mellomstor</option>
                    <option value={2}>Stor</option>
                </select>

                
            </label>
            


        </div>,

        <div className={styles.orderContainer}>
            <h2>Når passer det</h2>
            <button
                className={`${styles.nextButton} ${hideCalendar ? styles.active : ""}`}
                type="button"
                onClick={() => {
                    setHideCalendar(prev => !prev);

                    if (!hideCalendar) {
                        setAppointmentAt("");
                    }
                }}
            >
                {hideCalendar
                    ? "✓ Kontakt meg ved første ledige tidspunkt"
                    : "Kontakt meg ved første ledige tidspunkt"}
            </button>
            <div className={styles.summaryDivider}></div>
            {!hideCalendar && (
                <Calendar onChange={setAppointmentAt} />
            )}
            <input
                type="hidden"
                name="appointmentAt"
                value={appointmentAt}

               
            />
            
        </div>,

        <div className={styles.orderContainer}>
            
            <h2>Kontaktinformasjon</h2>
            <div className={styles.summaryDivider}></div>
            <div className={styles.contactInputFieldContainer}>

                

                {/* Bekreftelser */}
                

                {/* Tidspunkt */}
                

                {/* Melding */}
                <Input 
                type="text" 
                name="name" 
                placeholder="Ola Nordmann *" 
                inputText="Navn"
                required={true}
                />
                

                {/* Kunde */}
                
                <Input 
                type="text" 
                name="address"
                placeholder="Eksempelveien 123 *" 
                inputText="Addresse"
                required={true}
                />

                <Input 
                type="tel" 
                name="number" 
                placeholder="12345678 *" 
                inputText="Telefon"
                required={true}
                />

                <Input 
                type="email" 
                name="email" 
                onChange={(e) => setEmail(e.target.value)} 
                placeholder="ola@example.com *" 
                inputText="Email"
                required={true}
                />

                <Input 
                type="text" 
                name="message" 
                placeholder="Melding" 
                inputText="Melding"
                required={true}
                />

            </div>
        </div>,

        <div className={styles.orderContainer}>
            <h2>Bekreft booking</h2>
            <label>
                <input type="hidden" name="termsAccepted" value="true" defaultChecked/>
                

            </label>
            <label>
                <input type="hidden" name="utilitesConfirmed" value="true" defaultChecked/>
                
            </label>
            
            <SubmitButton loading={loading} className={styles.submitButton}>
                Send bestilling
            </SubmitButton>

            <p>Ingen forhåndsbetaling. Pris bekreftes på stedet, og betaling skjer først etter at tjenesten er utført. Ordrebekreftelse sendes på mail til <span className={styles.summaryEmail}>{email}</span></p>
            
        </div>
    ]

    

    
    //Submit event som kjører når bruker trykker på submit
    


   





    async function handleRegnummerChange(event: ChangeEvent<HTMLInputElement>) {
        let regInput = event.target.value;
        
        if (regInput.length == 7) {
            const data = await checkRegNummer(regInput);
            
            setCarSize(data.carSize)
            setCarModell(`${data.merke} ${data.modell}`);

        }
        


    }



    function nextStep() {
        setCurrentStep(prev => Math.min(prev + 1, orderSteps.length - 1));
    }

    function previousStep() {
        setCurrentStep(prev => Math.max(prev - 1, 0));
    }

    
    const indicators = [];

    for (let i = 0; i < 6; i++) {
    indicators.push(
        <span key={i}>
        {i <= currentStep ? <CircleCheck className={styles.blue} /> : <Circle className={styles.blue} />}
        </span>
    );
    }


    return (
        <div>
            <div className={styles.stepsIndicator}>
                {indicators}
            </div>
            <form className={styles["form"]} onSubmit={handleSubmit} noValidate> 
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
                    <div className={`${currentStep === orderSteps.length-1 ? "" : styles.hideSummary} ${styles.orderContainer} ${styles.summary}`}>
                        <div className={styles.summaryHeader}>
                            <div className={styles.iconContainer}>
                                <ShoppingCart/>
                            </div>
                            
                            <h2>Sammendrag</h2>
                        </div>
                        
                            <div>
                                {[...selectedServices]
                                .sort((a, b) => {
                                    if (a === selectedService.id) return -1;
                                    if (b === selectedService.id) return 1;
                                    return 0;
                                })
                                .map(id => {
                                    const service = services.find(service => service.id === id);
                                    const additionalService = additionalServices.find(service => service.id === id);

                                    if (service) {
                                        return (
                                            <div key={id} className={styles.summaryRow}>
                                                <span className={styles.grey}>{service.name}</span>
                                                <span>{service.cost.size.mellomstor.price} kr</span>
                                            </div>
                                        );
                                    }

                                    if (additionalService) {
                                        return (
                                            <div key={id} className={styles.summaryRow}>
                                                <span className={styles.grey}>{additionalService.name}</span>
                                                <span>+ {additionalService.cost[carSize]} kr</span>
                                            </div>
                                        );
                                    }

                                    return null;
                                })}
                            </div>
                            <div className={styles.summaryDivider}></div>


                            <div className={styles.summaryRow}>
                                <span>Subtotal</span>
                                <span>{total*0.8} kr</span>
                            </div>
                            <div className={styles.summaryRow}>
                                <span>Mva (25%)</span>
                                <span>{total*0.2} kr</span>
                                </div>
                            <div className={styles.summaryDivider}></div>
                            <div className={styles.summaryRow}>
                                <span className={styles.totalSpan}>Total (inkl. mva)</span>
                                <span className={styles.totalSpanPrice}>{total} kr</span>
                            </div>
                    </div>
                </section>

            </form>
            <div className={styles.navigationButtons}>
                <button className={styles.backButton} onClick={previousStep} disabled={currentStep === 0}  type="button">
                    <ArrowLeft/>
                    Tilbake
                </button>
                <button className={styles.nextButton} onClick={nextStep} disabled={currentStep === 5}  type="button">
                    Neste 
                    <ArrowRight/>
                </button>
            </div>
            


        </div>
        
    )
}





export default OrderForm;
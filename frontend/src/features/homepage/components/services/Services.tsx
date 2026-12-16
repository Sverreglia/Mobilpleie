import styles from "./services.module.css";
import ServiceContainer from "@/features/booking/components/serviceContainer/ServiceContainer";
import services from "@/data/services";

const chosenServices = services.filter(service =>
    [5, 4, 3].includes(service.id)
);

export default function Services() {
    return (
        <section className={styles.section}>
            
                {chosenServices.map(service => (
                    <ServiceContainer
                        key={service.id}
                        service={service}
                    />
                ))}
            
        </section>
        
    );
}
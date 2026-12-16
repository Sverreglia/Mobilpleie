import ServiceContainer from "@/features/booking/components/serviceContainer/ServiceContainer"
import services from "@/data/services"
import styles from "./services.module.css"

export default function Services() {
    return (
        <section className={styles.section}>
            {services.map(service=> (
                <ServiceContainer
                key={service.id}
                service={service}
                
                
                />
            ))}
        </section>
    )
}
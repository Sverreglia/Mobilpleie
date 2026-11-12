import styles from "./additionalService.module.css"





import type Service from "@/data/Service"

export default function AdditionalService({ service, size, onClick }: {service: Service, size: keyof Service["cost"]["size"], onClick: () => void;}) {
    return (
        <div onClick={onClick} className={styles.container}>
            <div className={styles.image}>
                <p>Bilde</p>
            </div>
            <div className={styles.text}>
                <h3>{service.name}</h3>
                <p>{service.description}</p>
            </div>
            
            <div className={styles.price}>
                <h3>{service.cost.size[size].price}</h3>
            </div>
        </div>





    )
}
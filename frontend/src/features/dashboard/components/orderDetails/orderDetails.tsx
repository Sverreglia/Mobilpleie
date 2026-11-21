
import type Order from "./../../types/Order";
import styles from "./orderDetails.module.css";

import {
    sendThankYouMail,
    sendOrderMail
} from "@/api/services/emailActions";

import { deleteOrder } from "@/api/delete/deleteOrder";
import { updateOrderStatus } from "@/api/put/updateOrderStatus";

import {FileText,ReceiptText,Send,CircleCheck,Trash2,UserRound,MapPin,CalendarDays,Clock,X} from "lucide-react";

import Actionbutton from "@/features/dashboard/components/actionButton/ActionButton/actionButton";

interface orderDetailsProps {
    order: Order;
    showInvoice: (order: Order) => void;
    cred: string;
    onClose?: () => void;
}

function OrderDetails({order, showInvoice, cred, onClose}: orderDetailsProps) {

    const orderMailSent = order.emails?.some(
        email =>
            email.templateName === "order_mail" &&
            ["sent", "opened"].includes(email.status)
    );

    const thankMailSent = order.emails?.some(
        email =>
            email.templateName === "thank_mail" &&
            ["sent", "opened"].includes(email.status)
    );

    const completed = order.orderStatus === "completed";
    const upcoming = order.orderStatus === "upcoming";

    return (
        <div className={styles.container}>

            {/* Mobile handle */}
            <div className={styles.mobileHandle}>
                <span />
                {onClose && (
                    <button onClick={onClose} aria-label="Lukk detaljer">
                        <X size={19} />
                    </button>
                )}
            </div>

            {/* Header */}
            <div className={styles.header}>

                <div className={styles.headerTop}>
                    <span className={styles.orderId}>
                        #{order.orderId}
                    </span>

                    <span className={`${styles.status} ${
                        completed ? styles.completed :
                        upcoming ? styles.upcoming :
                        styles.cancelled
                    }`}>
                        {order.orderStatus}
                    </span>
                </div>

                <div className={styles.headerMain}>
                    <div>
                        <h2>{order.carModel}</h2>
                        <span>{order.carSize}</span>
                    </div>

                    <div className={styles.price}>
                        {order.price} kr
                    </div>
                </div>
            </div>

            {/* Customer */}
            <section className={styles.section}>
                <h3>Bestillingsinformasjon</h3>

                <div className={styles.infoItem}>
                    <div className={styles.iconBox}>
                        <UserRound size={19} />
                    </div>

                    <div>
                        <span>Kunde</span>
                        <strong>{order.customer.name}</strong>
                    </div>
                </div>

                <div className={styles.infoItem}>
                    <div className={styles.iconBox}>
                        <MapPin size={19} />
                    </div>

                    <div>
                        <span>Adresse</span>
                        <strong><a
                            href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(order.customer.address)}&travelmode=driving&dir_action=navigate`}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Start navigasjon
                        </a></strong>
                    </div>
                </div>

                <div className={styles.infoItem}>
                    <div className={styles.iconBox}>
                        <CalendarDays size={19} />
                    </div>

                    <div>
                        <span>Dato og tid</span>
                        <strong>{order.appointmentAt}</strong>
                    </div>
                </div>

                <div className={styles.infoItem}>
                    <div className={styles.iconBox}>
                        <Clock size={19} />
                    </div>

                    <div>
                        <span>Estimert varighet</span>
                        <strong>{order.duration} minutter</strong>
                    </div>
                </div>
            </section>

            

            {/* Services */}
            <section className={styles.section}>
                <h3>Tjenester</h3>

                <div className={styles.serviceList}>
                    {order.services.map((service) => (
                        <span>{service.serviceName}</span>
                    ))}
                </div>
            </section>

            

            {/* Actions */}
            <section className={styles.actions}>
                <h3>Handlinger</h3>

                <div className={styles.buttonGrid}>

                    <button
                        onClick={() => showInvoice(order)}
                        className={styles.invoiceButton}
                    >
                        <FileText size={17} />
                        Fakturautkast
                    </button>

                    <Actionbutton
                        action={() => sendOrderMail(order.orderId, cred)}
                        className={`${styles.actionButton} ${
                            orderMailSent ? styles.disable : ""
                        }`}
                        disable={orderMailSent}
                    >
                        <ReceiptText size={17} />
                        Send ordre
                    </Actionbutton>

                    <Actionbutton
                        action={() => sendThankYouMail(order.orderId, cred)}
                        className={`${styles.actionButton} ${
                            thankMailSent || upcoming ? styles.disable : ""
                        }`}
                        disable={thankMailSent || upcoming}
                    >
                        <Send size={17} />
                        Send takkemail
                    </Actionbutton>

                    <Actionbutton
                        action={() =>
                            updateOrderStatus(order.orderId, "completed", cred)
                        }
                        className={`${styles.completeButton} ${
                            completed ? styles.disable : ""
                        }`}
                        disable={completed}
                    >
                        <CircleCheck size={17} />
                        Marker som fullført
                    </Actionbutton>

                    <Actionbutton
                        action={() => deleteOrder(order.orderId, cred)}
                        className={styles.deleteButton}
                        disable={false}
                    >
                        <Trash2 size={17} />
                        Slett bestilling
                    </Actionbutton>

                </div>
            </section>

        </div>
    );
}

export default OrderDetails;

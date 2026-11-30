
    import type Order from "./../../types/Order";
    import styles from "./orderDetails.module.css";

    import {
        sendThankYouMail,
        sendOrderMail
    } from "@/api/services/emailActions";

    import { deleteOrder } from "@/api/delete/deleteOrder";
    import { updateOrderStatus } from "@/api/put/updateOrderStatus";

    import {FileText,Send,CircleCheck,Trash2,UserRound,MapPin,CalendarDays,Clock,X,CalendarX, MessageCircle } from "lucide-react";

    import Actionbutton from "@/features/dashboard/components/actionButton/ActionButton/actionButton";

    import { useState, useRef, useEffect } from "react";

    import ToReadableDateTime from "@/features/dashboard/components/ToReadableDatetime/ToReadableDatetime";
    // import { updateOrderAppointment } from "@/api/put/updateOrderAppointment"
  
    interface orderDetailsProps {
        order: Order;
        showInvoice: (order: Order) => void;
        cred: string;
        closeMobile: (order: Order | null) => void;
        date: string;
        
    }

    function OrderDetails({order, showInvoice, cred, closeMobile}: orderDetailsProps) {
        //Mobileffekt, fjerner muligjet til å scrolle i body
        useEffect(() => {
            if (window.innerWidth > 768) return;

            document.body.style.overflow = "hidden";

            return () => {
                document.body.style.overflow = "";
            };
        }, []);

       

        const [closeOnMobile, SetCloseOnMobile] = useState(false);
        const [scrollPosition, setScrollPosition] = useState(0);
        const [appointmentAt, setAppointmentAt] = useState("");
        
        const [dragY, setDragY] = useState(0);

        const startY = useRef(0);

            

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
        const cancelled = order.orderStatus === "cancelled";
        const invoiceCreated = order.invoice_created;



        function handleScroll(event: React.UIEvent<HTMLDivElement>) {
            setScrollPosition(event.currentTarget.scrollTop);
        }

        function handleTouchStart(event: React.TouchEvent<HTMLDivElement>) {
            startY.current = event.touches[0].clientY;
        }

        function handleTouchMove(event: React.TouchEvent<HTMLDivElement>) {
            const currentY = event.touches[0].clientY;
            const difference = currentY - startY.current;

            if (scrollPosition <= 0 && difference > 0) {
                setDragY(difference);
            }
        }

        function handleTouchEnd() {
            if (dragY > 120) {
                SetCloseOnMobile(true);
            } else {
                setDragY(0);
            }
        }


        return (
            <div  className={
                closeOnMobile
                    ? `${styles.close} ${styles.container}`
                    : styles.container
            }
            style={{
                transform: `translateY(${dragY}px)`,
                transition: dragY === 0 ? "transform 0.3s ease" : "none"
            }}
                    onScroll={handleScroll}
                    onTouchStart={handleTouchStart}
                    onTouchMove={handleTouchMove}
                    onTouchEnd={handleTouchEnd}
                    onAnimationEnd={(event) => {
                if (event.target === event.currentTarget && closeOnMobile) {
                    closeMobile(null);
                }
            }}
            
            >
                
                {/* Mobile handle */}
                <div className={styles.mobileHandle}>
                    <span />
                    <button
                        type="button"
                        onClick={() =>{SetCloseOnMobile(true)}}
                        aria-label="Lukk detaljer"
                    >
                        <X size={19} />
                    </button>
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
                            {order.orderStatus === "upcoming"
                            ? "Kommende"
                            : order.orderStatus === "completed"
                                ? "Fullført"
                                : order.orderStatus === "cancelled"
                                ? "Avbestilt"
                                : order.orderStatus}
                        </span>
                    </div>

                    <div className={styles.headerMain}>
                        <div>
                            <h2>{order.carModel}</h2>
                            <span>{order.carSize == "1" ? "Mellomstor" : "Stor"}</span>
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
                            <strong>{order.customer.name}, tlf: <a href={`tel:${order.customer.phone}`}>{order.customer.phone}</a></strong>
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
                                Google maps: {order.customer.address}
                            </a></strong>
                        </div>
                    </div>

                    <div className={`${styles.infoItem} ${styles.showDateOrCalendar}`}>
                        <div className={styles.iconBox}>
                            <CalendarDays size={19} />
                        </div>

                        <div>
                            <span>Dato og tid</span>
                            <strong>
                            <ToReadableDateTime
                                order={order}
                                appointmentAt={appointmentAt}
                                setAppointmentAt={setAppointmentAt}
                                cred={cred}
                            />
                            </strong>
                            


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

                    <div className={styles.infoItem}>
                        <div className={styles.iconBox}>
                            <MessageCircle size={19} />
                        </div>

                        <div>
                            <span>Melding</span>
                            <strong>{order.notes}</strong>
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
                        <Actionbutton
                            action={() =>
                                updateOrderStatus(order.orderId, "completed", cred, "")
                            }
                            className={`${styles.completeButton} ${
                                completed ? styles.disable : ""
                            }`}
                            disable={completed}
                        >
                            <CircleCheck size={17} />
                            Marker som fullført
                        </Actionbutton>
                        <button
                            onClick={() => showInvoice(order)}
                            className={`${styles.invoiceButton} ${invoiceCreated ? styles.disable : ""}`}
                            disabled={invoiceCreated}
                        >
                            <FileText size={17} />
                            Fakturautkast
                        </button>

                        <Actionbutton
                            action={() => sendOrderMail(order.orderId, cred)}
                            className={`${styles.actionButton} ${orderMailSent ? styles.disable : ""}`}
                            disable={orderMailSent}
                        >
                            <Send size={17} />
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
                            action={() => deleteOrder(order.orderId, cred)}
                            className={`${styles.deleteButton}  ${invoiceCreated ? styles.disable : ""}`}
                            disable={invoiceCreated}
                        >
                            <Trash2 size={17} />
                            Slett bestilling
                        </Actionbutton>
                        <Actionbutton
                            action={() => 
                                
                                updateOrderStatus(order.orderId, "cancelled", cred, "Avbestilt av admin")
                            
                            }
                            className={`${styles.cancelButton} ${
                                cancelled || invoiceCreated ? styles.disable : ""
                            }`}
                            disable={cancelled || invoiceCreated}
                        >
                            <CalendarX size={17} />
                            Avbestill
                        </Actionbutton>

                    </div>
                </section>

            </div>
        );
    }

    export default OrderDetails;

    
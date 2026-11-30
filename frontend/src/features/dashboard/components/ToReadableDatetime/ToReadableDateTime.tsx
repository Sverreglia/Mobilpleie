import type Order from "@/features/dashboard/types/Order";
import Calendar from "@/features/booking/components/calendar/Calendar";
import ActionButton from "../actionButton/ActionButton/actionButton";
import { updateOrderAppointment } from "@/api/put/updateOrderStatus";


interface Props {
    order: Order;
    appointmentAt: string;
    setAppointmentAt: (date: string) => void;
    cred: string
}

export default function ToReadableDateTime({order, appointmentAt, setAppointmentAt, cred}: Props) {
    console.log(order.appointmentAt)
    const formattedDate = order.appointmentAt
        ? new Intl.DateTimeFormat("nb-NO", {
              weekday: "long",
              day: "numeric",
              month: "long",
              hour: "2-digit",
              minute: "2-digit",
              timeZone: "Europe/Oslo"
          }).format(new Date(order.appointmentAt))
        : "Ikke satt";

    if (formattedDate == "Ikke satt") {
        return (
        <div>
            <span>{formattedDate}</span>

            <Calendar onChange={setAppointmentAt} />

            <ActionButton
            
                action={()=>updateOrderAppointment(order.orderId, appointmentAt, cred,)}
                disable={!appointmentAt}
            >
                Lagre tidspunkt
            </ActionButton>
        </div>
    );
    } else {
        return formattedDate;
    }

    
}

// action={() =>
//                                 updateOrderStatus(order.orderId, "completed", cred, "")
//                             }
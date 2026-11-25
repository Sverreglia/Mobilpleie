import type Order from "@/features/dashboard/types/Order";
import Calendar from "@/features/booking/components/calendar/Calendar";
import ActionButton from "../actionButton/ActionButton/actionButton";

interface Props {
    order: Order;
    appointmentAt: string;
    setAppointmentAt: (date: string) => void;
    onSave: () => Promise<unknown>;
}

export default function ToReadableDateTime({order, appointmentAt, setAppointmentAt, onSave}: Props) {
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
                action={onSave}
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
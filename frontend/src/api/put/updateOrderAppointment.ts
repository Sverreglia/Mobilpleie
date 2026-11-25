const API_URL = import.meta.env.VITE_API_URL;

export async function updateOrderAppointment(
    orderId: number,
    appointmentAt: string,
    credentials: string,
    
): Promise<unknown> {
    const response = await fetch(
        `${API_URL}/api/orders/${orderId}/appointment`,
        {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Basic ${credentials}`,
            },
            body: JSON.stringify({ appointmentAt })
        }
    );

    if (!response.ok) {
        throw new Error("Kunne ikke oppdatere ordrestatus.");
    }

    window.location.reload()

    return response.text();
}
    
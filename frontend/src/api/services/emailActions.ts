const API_URL = import.meta.env.VITE_API_URL;

export async function sendOrderMail(orderId: number, credentials: string): Promise<unknown> {
    console.log(orderId)
    const response = await fetch(
        `${API_URL}/api/emails/order-confirmation?orderId=${orderId}`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Basic ${credentials}`,
            },
        }
    );

    if (!response.ok) {
        throw new Error("Kunne ikke sende mail..");
    }

    return response.json();
}


export async function sendThankYouMail(orderId: number, credentials: string): Promise<unknown> {
    console.log(orderId)
    const response = await fetch(
        `${API_URL}/api/emails/thank-you?orderId=${orderId}`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Basic ${credentials}`,
            },
        }
    );

    if (!response.ok) {
        throw new Error("Kunne ikke sende mail..");
    }

    window.location.reload();

    return response.json();
}


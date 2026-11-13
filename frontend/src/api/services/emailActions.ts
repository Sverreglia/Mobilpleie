const API_URL = import.meta.env.VITE_API_URL;

export async function sendOrderMail(orderId: number) {
    console.log(orderId)
    const response = await fetch(
        `${API_URL}/api/email/send/thank-you?orderId=${orderId}`,
        {
            method: "POST"
        }
    );

    if (!response.ok) {
        throw new Error("Kunne ikke sende mail..");
    }

    return response.json();
}


export async function sendThankYouMail(orderId: number) {
    console.log(orderId)
    const response = await fetch(
        `http://localhost:8080/api/email/send/thank-you?orderId=${orderId}`,
        {
            method: "POST"
        }
    );

    if (!response.ok) {
        throw new Error("Kunne ikke sende mail..");
    }

    return response.json();
}


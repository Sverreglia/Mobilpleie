async function sendOrderMail(orderId: number) {
    console.log(orderId)
    const response = await fetch(
        "http://localhost:8080/api/invoice",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ id: orderId })
        });

    if (!response.ok) {
        throw new Error("Kunne ikke opprette fakturautkast");
    }

    return response.json();
}


async function sendThankYouMail(orderId: number) {
    console.log(orderId)
    const response = await fetch(
        "http://localhost:8080/api/invoice",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ id: orderId })
        });

    if (!response.ok) {
        throw new Error("Kunne ikke opprette fakturautkast");
    }

    return response.json();
}
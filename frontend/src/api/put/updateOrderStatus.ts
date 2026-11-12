export async function updateOrderStatus(
    orderId: number,
    status: string
) {
    const response = await fetch(
        `http://localhost:8080/api/order/update/${orderId}`,
        {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ status })
        }
    );

    if (!response.ok) {
        throw new Error("Kunne ikke oppdatere ordrestatus.");
    }

    window.location.reload()

    return response.text();
}
    
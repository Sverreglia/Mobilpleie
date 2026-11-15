const API_URL = import.meta.env.VITE_API_URL;

export async function updateOrderStatus(
    orderId: number,
    status: string,
    credentials: string
): Promise<unknown> {
    const response = await fetch(
        `${API_URL}/api/order/update/${orderId}`,
        {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Basic ${credentials}`,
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
    
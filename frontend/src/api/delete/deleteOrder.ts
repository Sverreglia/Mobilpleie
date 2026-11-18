const API_URL = import.meta.env.VITE_API_URL;

export async function deleteOrder(orderId: number, credentials: string): Promise<unknown> {
    const confirmed = confirm(`Er du sikker på at du vil slette ordrenummer ${orderId}?`);

    if (!confirmed) {
        return false; 
    }

    const response = await fetch(
        `${API_URL}/api/orders/${orderId}`,
        {
            method: "DELETE",
            headers: {
                Authorization: `Basic ${credentials}`,
            },
        }
    );

    if (!response.ok) {
        throw new Error("Kunne ikke slette ordre.");
    } 

    window.location.reload();

    return true;

}


export async function deleteOrder(orderId: number, credentials: string): Promise<unknown> {
    const confirmed = confirm(`Er du sikker på at du vil slette ordrenummer ${orderId}?`);

    if (!confirmed) {
        return false; 
    }

    const response = await fetch(
        `http://localhost:8080/api/delete/${orderId}`,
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


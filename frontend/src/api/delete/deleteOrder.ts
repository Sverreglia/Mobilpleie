export async function deleteOrder(orderId: number, credentials: string): Promise<unknown> {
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


export async function deleteOrder(orderId: number) {
    const response = await fetch(
        `http://localhost:8080/api/delete/${orderId}`,
        {
            method: "DELETE"
        }
    );

    if (!response.ok) {
        throw new Error("Kunne ikke slette ordre.");
    }

    window.location.reload();
}


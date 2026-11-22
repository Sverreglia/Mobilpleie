const API_URL = import.meta.env.VITE_API_URL;

export async function createInvoiceDraft(orderId: number, credentials: string): Promise<unknown> {
    console.log(orderId)
    const response = await fetch(
        `${API_URL}/api/invoices`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Basic ${credentials}`,
            },
            body: JSON.stringify({ id: orderId }),
        }
    );

    if (!response.ok) {
        throw new Error("Kunne ikke opprette fakturautkast");
    }

    alert(`Fakturautkast opprettet for order-id ${orderId}`);
    window.location.reload();
    return response.json();
}








// export async function createInvoiceDraft(
//     orderId: number,
//     formData: FormData
// ) {
//     const response = await fetch(
//         `http://localhost:8080/api/invoice/draft/${orderId}`,
//         {
//             method: "POST",
//             body: formData
//         }
//     );

//     if (!response.ok) {
//         throw new Error("Kunne ikke opprette fakturautkast");
//     }

//     return response.json();
// }





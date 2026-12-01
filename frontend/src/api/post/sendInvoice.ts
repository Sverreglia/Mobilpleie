const API_URL = import.meta.env.VITE_API_URL;

interface InvoiceData {
    name: string;
    email: string;
    phone: string;
    address: string;
    postalCode: string;
    postalPlace: string;
    daysUntilDueDate: number;
    issueDate: string;
    invoiceText: string;
}


export async function createInvoiceDraft(orderId: number, credentials: string, data: InvoiceData
 ): Promise<unknown> {
    console.log(orderId)
    const response = await fetch(
        `${API_URL}/api/invoices`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Basic ${credentials}`,
            },
            body: JSON.stringify({ id: orderId, ...data }),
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





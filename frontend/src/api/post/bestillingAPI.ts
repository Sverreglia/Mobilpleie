const API_URL = import.meta.env.VITE_API_URL;

export async function sendBestilling(data: FormData) {
    const rawData = {
        customerId: null,

        name: String(data.get("name")),
        address: String(data.get("address")),
        number: String(data.get("number")),
        email: String(data.get("email")),
        message: String(data.get("message") ?? ""),

        carModel: String(data.get("carModel")).toUpperCase(),
        carSize: Number(data.get("carSize")),
        plate: String(data.get("plate")),

        products: data.getAll("products").map(Number),

        termsAcceptet: data.has("termsAccepted"),
        utilitesConfirmed: data.has("utilitesConfirmed"),

        appointmentAt: String(data.get("appointmentAt"))
    };

    try {
        const response = await fetch(`${API_URL}/api/orders`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        }, 
        body: JSON.stringify(rawData)
        });

        //Response er et objekt, sjekker om property ok = true, da er http request vellykket
        if (response.ok != true) {
            throw new Error(`Https-feil:' ${response.status}`);
        }
        console.log(response.ok)
        return response;

    } catch (error){
        console.log(error);

        throw error;
    }



}
    






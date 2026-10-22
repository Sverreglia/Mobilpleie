

export async function sendBestilling(data: FormData) {

    try {
        const response = await fetch("http://localhost:8080/find/pd38616", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        }, 
        body: JSON.stringify(data)
        });

        //Response er et objekt, sjekker om property ok = true, da er http request vellykket
        if (response.ok != true) {
            throw new Error(`Https-feil:' ${response.status}`);
        }

        return response;

    } catch (error){
        console.log(error);

        throw error;
    }



}
    






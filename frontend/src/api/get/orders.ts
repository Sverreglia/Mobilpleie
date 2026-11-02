export default async function getOrders(): Promise<Record<string, string>> {
    const response = await fetch("http://localhost:8080/api/get/orders")   
    
    if (!response.ok) {
        throw new Error("Noe gikk galt..");
    }  


    return {
        "name" : "hei"
    }



}
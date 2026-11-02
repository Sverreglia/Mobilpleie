
export async function checkRegNummer(regNummer: string): Promise<Record<string, string>> {
    const response = await fetch(
        `http://localhost:8080/api/find/${encodeURIComponent(regNummer)}`
    );

    if (!response.ok) {
        throw new Error("Registreringsnummer ikke funnet");
    }   

    const data = await response.json();
    const root = data.kjoretoydataListe[0]
    .godkjenning.tekniskGodkjenning.tekniskeData.generelt;

    const filtered = {
        "merke" : root.merke[0].merke,
        "modell" : root.handelsbetegnelse[0]
    };
    

    return await filtered;
}
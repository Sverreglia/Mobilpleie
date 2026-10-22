
export async function checkRegNummer(regNummer: string) {
    const response = await fetch(
        `http://localhost:8080/find/${encodeURIComponent(regNummer)}`
    );

    if (!response.ok) {
        throw new Error("Registreringsnummer ikke funnet");
    }

    return await response.json();
}
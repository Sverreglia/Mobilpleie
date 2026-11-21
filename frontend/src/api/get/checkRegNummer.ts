const API_URL = import.meta.env.VITE_API_URL;

type CarData = {
    merke: string;
    modell: string;
    carSize: number;
};

export async function checkRegNummer(
    regNummer: string
): Promise<CarData> {
    const response = await fetch(
        `${API_URL}/api/vehicles/${encodeURIComponent(regNummer)}`
    );

    if (!response.ok) {
        const errorText = await response.text();

        alert(
            `Status: ${response.status}\n` +
            `URL: ${response.url}\n` +
            `Feil: ${errorText}`
        );

        throw new Error("Biloppslag feilet");
    }

    const data = await response.json();

    const vehicle = data.kjoretoydataListe?.[0];

    if (!vehicle) {
        throw new Error("Fant ingen kjøretøydata");
    }

    const technicalApproval =
        vehicle.godkjenning.tekniskGodkjenning;

    const technicalData = technicalApproval.tekniskeData;

    const root = technicalData.generelt;
    const dimensions = technicalData.dimensjoner;

    const length = Number(dimensions.lengde);
    const width = Number(dimensions.bredde);

    if (Number.isNaN(length) || Number.isNaN(width)) {
        throw new Error("Kunne ikke hente bilens dimensjoner");
    }

    const vehicleType =
        technicalApproval.kjoretoyklassifisering.tekniskKode.kodeVerdi;

    const brand = root.merke[0].merke;
    const model = root.handelsbetegnelse[0];

    const carSize = calculateCarSize(
        length,
        width,
        vehicleType,
        brand,
        model
    );

    return {
        merke: brand,
        modell: model,
        carSize: carSize
    };
}

function calculateCarSize(
    length: number,
    width: number,
    vehicleType: string,
    brand: string,
    model: string
): number {

    const normalizedModel = model.toLowerCase();
    const normalizedBrand = brand.toLowerCase();

    // Alle varebiler blir store
    if (vehicleType === "N1") {
        return 2;
    }

    // Kjente store SUV-modeller
    const largeSUVs = [
        "explorer",
        "kodiaq",
        "x5",
        "x6",
        "x7",
        "q7",
        "q8",
        "gle",
        "gls",
        "land cruiser",
        "discovery",
        "range rover",
        "touareg",
        "xc90"
    ];

    if (largeSUVs.some(name => normalizedModel.includes(name))) {
        return 2;
    }

    // Eksempel på bruk av bilmerke og modell
    if (
        normalizedBrand.includes("tesla") &&
        normalizedModel.includes("model x")
    ) {
        return 2;
    }

    // Store biler basert på dimensjoner
    if (length >= 5000 || width >= 1950) {
        return 2;
    }

    // Store terrenggående biler
    if (vehicleType === "M1G" && length >= 4500) {
        return 2;
    }

    // Alle andre biler blir mellomstore
    return 1;
}

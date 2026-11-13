
export default function validateForm(formData: FormData): boolean {
    const requiredFields = [
        "carModel",
        "carSize",
        "plate",
        "appointmentAt",
        "name",
        "message",
        "address",
        "number",
        "email"
    ];

    for (const field of requiredFields) {
        const value = formData.get(field);

        if (!value || value.toString().trim() === "") {
            alert("Du må fylle ut alle feltene før du kan fortsette.");
            return false;
        }
    }

    const email = formData.get("email")?.toString() ?? "";

    if (!validateEmail(email)) {
        alert("Du må skrive inn en gyldig e-postadresse.");
        return false;
    }

    return true;
}



function validateEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

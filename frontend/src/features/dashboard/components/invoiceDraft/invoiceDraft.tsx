
import styles from "./InvoiceDraft.module.css";
import type Order from "./../../types/Order";
import { createInvoiceDraft } from "./../../../../api/post/sendInvoice"
import { FilePlus } from "lucide-react"; 

import useApiAction from "@/features/dashboard/hooks/useApiAction"
import SubmitButton from "@/features/dashboard/components/actionButton/SubmitButton/SubmitButton"

interface InvoiceFormProps {
    order: Order;
    hideInvoice: () => void;
    cred: string
    
}

function InvoiceForm({ order, hideInvoice, cred }: InvoiceFormProps) {
    const { loading, execute } = useApiAction();

    //Async foran her siden dette blir en arrow funksjon
    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    await execute(() =>
        createInvoiceDraft(
            order.orderId,
            cred,
            {
                name: formData.get("customerName") as string,
                email: formData.get("customerEmail") as string,
                phone: formData.get("customerPhone") as string,
                address: formData.get("customerAddress") as string,
                postalCode: formData.get("postalCode") as string,
                postalPlace: formData.get("postalPlace") as string,
                daysUntilDueDate: Number(formData.get("daysUntilDueDate")),
                issueDate: formData.get("issueDate") as string,
                invoiceText: formData.get("invoiceText") as string
            }
        )
    );
};

    

    return (
        <form className={styles.invoicePage} onSubmit={handleSubmit}>

            {/* Header */}
            <header className={styles.header}>
                <select className={styles.dropdownButton} defaultValue="invoice">
                    <option value="invoice">Ny faktura</option>
                    <option value="receipt">Ny kvittering</option>
                </select>

                <button
                    type="button"
                    className={styles.dropdownButton}
                    onClick={hideInvoice}
                >
                    Tilbake til bestillinger
                </button>
            </header>

            {/* Top section */}
            <div className={styles.topGrid}>

                {/* Invoice settings */}
                <section className={styles.card}>
                    <h2>Faktura</h2>

                    <div className={styles.settingsGrid}>
                        <div className={styles.field}>
                            <label htmlFor="dueDate">Dager til forfall</label>
                            <input
                                id="dueDate"
                                name="daysUntilDueDate"
                                type="number"
                                defaultValue={14}
                            />
                        </div>

                        <div className={styles.field}>
                            <label htmlFor="issueDate">Dato</label>
                            <input
                                id="issueDate"
                                name="issueDate"
                                type="date"
                            />
                        </div>
                    </div>

                    <div className={styles.field}>
                        <label htmlFor="bankAccount">Kontonummer</label>
                        <input
                            id="bankAccount"
                            name="bankAccount"
                            type="text"
                            defaultValue="1502020222"
                        />
                    </div>

                    <div className={styles.field}>
                        <label htmlFor="comment">Kommentar</label>
                        <textarea
                            id="comment"
                            name="invoiceText"
                            rows={4}
                        />
                    </div>
                </section>

                {/* Customer */}
                <section className={styles.card}>
                    <h2>Kunde</h2>

                    <div className={styles.field}>
                        <label htmlFor="customerName">Navn</label>
                        <input
                            id="customerName"
                            name="customerName"
                            type="text"
                            defaultValue={order.customer.name}
                        />
                    </div>

                    <div className={styles.field}>
                        <label htmlFor="customerEmail">E-post</label>
                        <input
                            id="customerEmail"
                            name="customerEmail"
                            type="email"
                            defaultValue={order.customer.email}
                        />
                    </div>

                    <div className={styles.field}>
                        <label htmlFor="customerPhone">Telefon</label>
                        <input
                            id="customerPhone"
                            name="customerPhone"
                            type="text"
                            defaultValue={order.customer.phone}
                        />
                    </div>

                    <div className={styles.field}>
                        <label htmlFor="customerAddress">Adresse</label>
                        <input
                            id="customerAddress"
                            name="customerAddress"
                            type="text"
                            defaultValue={order.customer.address}
                        />
                    </div>

                    <div className={styles.field}>
                        <label htmlFor="postalPlace">Poststed</label>
                        <input
                            id="postalPlace"
                            name="postalPlace"
                            type="text"
                        />
                    </div>

                    <div className={styles.field}>
                        <label htmlFor="postalCode">Postkode</label>
                        <input
                            id="postalCode"
                            name="postalCode"
                            type="number"
                        />
                    </div>
                </section>
            </div>

            {/* Invoice lines */}
            <section className={styles.card}>
                <h2>Fakturalinjer</h2>

                <div className={styles.invoiceTable}>
                    <div className={styles.tableHeader}>
                        <span>Beskrivelse</span>
                        <span>Pris</span>
                        <span>Antall</span>
                        <span>Rabatt</span>
                        <span></span>
                    </div>

                    {order.services.map((service, index) => (
                        <div
                            className={styles.invoiceRow}
                            key={service.serviceName?? index}
                        >
                            <div className={styles.productSelect}>
                                <input
                                    type="text"
                                    name={`lines[${index}].description`}
                                    defaultValue={service.serviceName}
                                />
                            </div>

                            <input
                                type="number"
                                name={`lines[${index}].unitPrice`}
                                defaultValue={service.price ?? 0}
                                step="0.01"
                            />

                            <input
                                type="number"
                                name={`lines[${index}].quantity`}
                                defaultValue={1}
                                min="1"
                                step="1"
                            />

                            <input
                                type="number"
                                name={`lines[${index}].discount`}
                                defaultValue={0}
                                min="0"
                                step="0.01"
                            />

                            <span className={styles.rowTotal}>
                                {service.price ?? 0},00
                            </span>
                        </div>
                    ))}
                </div>

                <div className={styles.invoiceFooter}>
                    <div className={styles.lineButtons}></div>

                    <div className={styles.invoiceSummary}>
                        <span>Avrunding: Ingen avrunding</span>
                        <span>Total rabatt: 0,00</span>
                        <strong>
                            {order.price * 0.8} ({order.price} inkl. mva)
                        </strong>
                    </div>
                </div>
            </section>

            {/* Submit */}
            <div className={styles.formActions}>
                <button
                    type="button"
                    className={styles.dropdownButton}
                    onClick={hideInvoice}
                >
                    Avbryt
                </button>

                <SubmitButton loading={loading} className={styles.dropdownButton}>
                    <FilePlus size={16} />
                    Opprett fakturautkast
                </SubmitButton>
                
            </div>

        </form>
    );
}

export default InvoiceForm;




// export default interface Order {
//     orderId: number;
//     created_at: string;
//     appointmentAt: string;
//     carModel: string;
//     discount: number;
//     orderStatus: string;

//     //Produkter
//     services: Product[];

//     //Kundeinfo
//     customer: Customer;

    
    
//     //Total
//     duration: number;
//     price: number;

//     //Mail status
// }

// export default interface Customer {
//     name: string;
//     phone_number: string;
//     address: string;
//     email: string;
// }
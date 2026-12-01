package no.mobilpleie.backend.invoice.dto

data class CreateInvoiceRequest(
    val id: Int,
    val name: String,
    val email: String,
    val phone: String,
    val address: String,
    val postalCode: String,
    val postalPlace: String,
    val daysUntilDueDate: Int,
    val issueDate: String?,
    val invoiceText: String?
)
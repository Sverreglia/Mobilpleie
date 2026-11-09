package no.mobilpleie.backend.order.invoice


data class InvoiceResponse(
    val invoiceId: Long? = null,
    val customerName: String? = null,
    val customerEmail: String? = null,
    val issueDate: String? = null,
    val dueDate: String? = null,
    val gross: Long? = null,
    val currency: String? = null,
    val lines: List<InvoiceDraftLine> = emptyList()
)
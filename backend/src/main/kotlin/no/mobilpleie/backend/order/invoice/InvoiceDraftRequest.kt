package no.mobilpleie.backend.order.invoice


data class InvoiceDraftRequest(
    val customerId: Long,
    val daysUntilDueDate: Int,
    val issueDate: String? = null,
    val invoiceText: String? = null,
    val yourReference: String? = null,
    val ourReference: String? = null,
    val orderReference: String? = null,
    val currency: String? = null,
    val projectId: Long? = null,
    val type: String = "invoice",
    val lines: List<InvoiceDraftLine>
)
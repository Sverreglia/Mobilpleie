package no.mobilpleie.backend.invoice.dto


data class InvoiceDraftLine(
    val productId: Long,
    val description: String,
    val unitPrice: Double?=null,
    val vatType: String,
    val quantity: Double,
    val incomeAccount: String = "3220"
    
)
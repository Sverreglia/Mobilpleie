package no.mobilpleie.backend.order.invoice


data class InvoiceDraftLine(
    val productId: Long,
    val description: String,
    val unitPrice: Double?=null,
    val vatType: String,
    val quantity: Double,
    val incomeAccount: String = "3220"
    
)
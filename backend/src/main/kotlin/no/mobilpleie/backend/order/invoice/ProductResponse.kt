package no.mobilpleie.backend.order.invoice
import java.math.BigDecimal

data class ProductResponse(
    val productId: Long,
    val name: String,
    val description: String?,
    val number: String?,
    val unitPrice: BigDecimal?,
    val vatType: String? = "outside",
    val active: Boolean?
)
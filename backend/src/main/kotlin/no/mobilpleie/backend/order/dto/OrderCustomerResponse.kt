package no.mobilpleie.backend.order.dto

data class OrderCustomerResponse(
    // val customerId: Long?,
    val name: String?,
    val phone: String?,
    val email: String?,
    val address: String?
)
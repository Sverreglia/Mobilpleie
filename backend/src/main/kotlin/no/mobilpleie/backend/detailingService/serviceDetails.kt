package no.mobilpleie.backend.detailingService

data class ServiceDetails1(
    // val servicePriceId: Long?,
    // val serviceId: Long?,
    val bulletpoints: String? = null,
    val description: String? = null,
    val fiken_product_id: Long,
    val serviceName: String?,
    val price: Double?,
    val durationMinutes: Int?
)

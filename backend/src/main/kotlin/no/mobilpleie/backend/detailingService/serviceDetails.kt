package no.mobilpleie.backend.detailingService

import java.math.BigDecimal


interface ServiceDetails {
    val id: Long
    val price: BigDecimal
    val durationMinutes: Long
    val serviceId: Long
    val serviceName: String
    val vehicleSizeId: Long
    val vehicleName: String
}
   



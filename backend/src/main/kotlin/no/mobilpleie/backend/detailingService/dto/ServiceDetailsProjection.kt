package no.mobilpleie.backend.detailingService.dto

import java.math.BigDecimal

//Brukes til å hente valgt kolonner av sql spørring
interface ServiceDetailsProjection {
    val id: Long
    val price: BigDecimal
    val durationMinutes: Long
    val serviceId: Long
    val serviceName: String
    val vehicleSizeId: Long
    val vehicleName: String
}
   



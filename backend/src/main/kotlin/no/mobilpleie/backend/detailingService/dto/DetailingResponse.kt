package no.mobilpleie.backend.detailingService.dto

interface DetailingResponse {
    val id: Int?
    val bulletpoints: String?
    val description: String?
    val serviceName: String?
    val price: Double?
    val durationMinutes: Int?
}
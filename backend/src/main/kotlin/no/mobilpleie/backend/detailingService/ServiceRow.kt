package no.mobilpleie.backend.detailingService

interface ServiceRow {
    val id: Int?
    val bulletpoints: String?
    val description: String?
    val serviceName: String?
    val price: Double?
    val durationMinutes: Int?
}
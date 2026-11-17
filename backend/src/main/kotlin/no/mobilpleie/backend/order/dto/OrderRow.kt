package no.mobilpleie.backend.order.dto
import java.time.LocalDateTime

interface OrderRow {
    val orderId: Long
    val carModel: String?
    val carSize: String?
    val orderStatus: String?
    val discount: Double?
    val notes: String?
    val appointmentAt: LocalDateTime?
    val serviceAddress: String?

    val customerId: Long?
    val customerName: String?
    val customerPhone: String?
    val customerEmail: String?
    val customerAddress: String?

    val fiken_product_id: Long
    val description: String?
    val bulletpoints: String?
    val servicePriceId: Long?
    val servicePrice: Double?
    val durationMinutes: Int?
    val serviceId: Long?
    val serviceName: String?

    val sentEmailId: Long?
    val emailStatus: String?
    val emailTemplateId: Long?
    val emailTemplateName: String?
    val emailOpenedAt: LocalDateTime?
}
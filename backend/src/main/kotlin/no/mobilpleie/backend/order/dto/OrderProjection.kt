package no.mobilpleie.backend.order.dto
import java.time.LocalDateTime


//DTO som brukes til å opprette OrderResponse vha customer, service og email response DTO, som returnere JSON av alle ordre
//Mapping av dette objektet returnerer til slutt Json
interface OrderProjection {
    val orderId: Long
    val carModel: String?
    val carSize: Int?
    val orderStatus: String?
    val discount: Double?
    val notes: String?
    val appointmentAt: LocalDateTime?
    val serviceAddress: String?
    val invoice_created: Boolean?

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
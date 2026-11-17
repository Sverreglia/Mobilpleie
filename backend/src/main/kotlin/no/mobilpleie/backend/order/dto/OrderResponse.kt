package no.mobilpleie.backend.order.dto
import java.time.LocalDateTime

data class OrderResponse(
    val orderId: Long,
    val carModel: String?,
    val carSize: String?,
    val orderStatus: String?,
    val discount: Double?,
    val notes: String?,
    val appointmentAt: LocalDateTime?,
    val serviceAddress: String?,

    val customer: CustomerResponse?,

    val services: List<ServiceResponse>,
    val emails: List<EmailResponse>,

    val price: Double?,
    val duration: Int? 
)

data class CustomerResponse(
    // val customerId: Long?,
    val name: String?,
    val phone: String?,
    val email: String?,
    val address: String?
)

data class ServiceResponse(
    // val servicePriceId: Long?,
    // val serviceId: Long?,
    val bulletpoints: String? = null,
    val description: String? = null,
    val fiken_product_id: Long,
    val serviceName: String?,
    val price: Double?,
    val durationMinutes: Int?
)

data class EmailResponse(
    // val emailId: Long?,
    val status: String?,
    // val templateId: Long?,
    val templateName: String?,
    val openedAt: LocalDateTime?
)
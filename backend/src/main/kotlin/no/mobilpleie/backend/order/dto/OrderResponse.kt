package no.mobilpleie.backend.order.dto
import java.time.LocalDateTime


//dto imports
import no.mobilpleie.backend.order.dto.OrderCustomerResponse
import no.mobilpleie.backend.order.dto.OrderServiceResponse
import no.mobilpleie.backend.order.dto.OrderEmailResponse





//Bruker 3 uavhenginge DTO
data class OrderResponse(
    val orderId: Long,
    val carModel: String?,
    val carSize: Int?,
    val orderStatus: String?,
    val discount: Double?,
    val notes: String?,
    val appointmentAt: LocalDateTime?,
    val serviceAddress: String?,

    val customer: OrderCustomerResponse?,

    val services: List<OrderServiceResponse>,
    val emails: List<OrderEmailResponse>,

    val price: Double?,
    val duration: Int?,
    val invoice_created: Boolean?, 
)





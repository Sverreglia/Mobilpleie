package no.mobilpleie.backend.order.dto
import java.time.LocalDateTime

data class OrderEmailResponse(
    // val emailId: Long?,
    val status: String?,
    // val templateId: Long?,
    val templateName: String?,
    val openedAt: LocalDateTime?
)
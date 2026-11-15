package no.mobilpleie.backend.email

import jakarta.persistence.*
import java.time.LocalDateTime

@Entity
@Table(name = "sent_emails")
class SentEmailEntity(

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    val id: Int = 0,

    @Column(name = "email_template_id")
    val emailTemplateId: Int,

    @Column(name = "order_id")
    val orderId: Int,

    @Column(name = "html_content", columnDefinition = "TEXT")
    val htmlContent: String,

    @Column(name = "status")
    val status: String,

    @Column(name = "sent_at")
    val sentAt: LocalDateTime,

    @Column(name = "recipient_email")
    val recipientEmail: String,

    @Column(name = "tracking_token", unique = true)
    val trackingToken: String,

    @Column(name = "subject")
    val subject: String,

    @Column(name = "opened_at")
    val openedAt: LocalDateTime? = null
)
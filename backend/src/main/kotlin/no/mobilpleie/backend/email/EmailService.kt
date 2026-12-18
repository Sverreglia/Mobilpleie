
package no.mobilpleie.backend.email

import no.mobilpleie.backend.order.dto.OrderResponse
import org.springframework.beans.factory.annotation.Value
import org.springframework.http.HttpEntity
import org.springframework.http.HttpHeaders
import org.springframework.http.MediaType
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional
import org.springframework.web.client.RestTemplate
import org.thymeleaf.TemplateEngine
import org.thymeleaf.context.Context
import java.util.UUID


//DTO
// import no.mobilpleie.backend.customer.dto.loginResponse

@Service
class EmailService(
    private val templateEngine: TemplateEngine,
    private val emailRepository: EmailRepository,
    @Value("\${RESEND_API_KEY}")
    private val resendApiKey: String
) {

    private val restTemplate = RestTemplate()

    private fun generateTrackingToken(): String {
        return UUID.randomUUID().toString()
    }

    @Transactional
    fun sendThankYouMail(order: OrderResponse) {
        val to = order.customer?.email
            ?: throw IllegalStateException("Kunden mangler e-postadresse")

        val trackingToken = generateTrackingToken()
        val context = Context()

        context.setVariable("customerName", order.customer.name)
        context.setVariable("trackingToken", trackingToken)

        sendHtmlEmail(
            order = order,
            subject = "Takk for at du valgte oss!",
            templateName = "thank-you",
            context = context
        )

        emailRepository.createSentMail(
            orderId = order.orderId,
            email = to,
            tracking = trackingToken,
            emailTemplateId = 2
        )
    }

    @Transactional
    fun sendOrderConfirmation(order: OrderResponse) {
        val to = order.customer?.email
            ?: throw IllegalStateException("Kunden mangler e-postadresse")

        val trackingToken = generateTrackingToken()
        val context = Context()

        context.setVariable("order", order)
        context.setVariable("trackingToken", trackingToken)

        sendHtmlEmail(
            order = order,
            subject = "Takk for din bestilling.",
            templateName = "order-confirmation",
            context = context
        )

        emailRepository.createSentMail(
            orderId = order.orderId,
            email = to,
            tracking = trackingToken,
            emailTemplateId = 1
        )
    }

    @Transactional
    fun trackEmailOpen(token: String) {
        emailRepository.updateEmailStatus(token)
    }


    
    @Transactional
    fun sendLogin(token: String, email: String) {

        val loginLink = "http://localhost:5173/min-side?token=$token"

        val context = Context()
        context.setVariable("loginLink", loginLink)

        val htmlContent = templateEngine.process("login", context)

        val headers = HttpHeaders().apply {
            contentType = MediaType.APPLICATION_JSON
            setBearerAuth(resendApiKey)
        }

        val body = mapOf(
            "from" to "Mobilpleie <kontakt@mobilpleie.no>",
            "to" to listOf(email),
            "subject" to "Her er din innlogging til Mobilpleie",
            "html" to htmlContent
        )

        val request = HttpEntity(body, headers)

        restTemplate.postForEntity(
            "https://api.resend.com/emails",
            request,
            String::class.java
        )
    }








    private fun sendHtmlEmail(
        order: OrderResponse,
        subject: String,
        templateName: String,
        context: Context
    ) {
        val to = order.customer?.email
            ?: throw IllegalStateException("Kunden mangler e-postadresse")

        val htmlContent = templateEngine.process(templateName, context)

        val headers = HttpHeaders().apply {
            contentType = MediaType.APPLICATION_JSON
            setBearerAuth(resendApiKey)
        }

        val body = mapOf(
            "from" to "Mobilpleie <kontakt@mobilpleie.no>",
            "to" to listOf(to),
            "subject" to subject,
            "html" to htmlContent
        )

        val request = HttpEntity(body, headers)

        restTemplate.postForEntity(
            "https://api.resend.com/emails",
            request,
            String::class.java
        )
    }
}

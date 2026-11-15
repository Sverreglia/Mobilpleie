package no.mobilpleie.backend.email
import org.springframework.stereotype.Service
//Package import
import no.mobilpleie.backend.order.OrderResponse

//Mail import
import org.springframework.mail.SimpleMailMessage
import org.springframework.mail.javamail.JavaMailSender
import org.thymeleaf.context.Context
import org.thymeleaf.TemplateEngine
import org.springframework.mail.javamail.MimeMessageHelper
import org.springframework.transaction.annotation.Transactional

import java.util.UUID


@Service
class EmailService(
    private val mailSender: JavaMailSender,
    private val templateEngine: TemplateEngine,
    private val emailRepository: EmailRepository
) {

    private fun generateTrackingToken(): String {
        return UUID.randomUUID().toString()
    }


    @Transactional
    fun sendThankYouMail(order: OrderResponse) {
        val to = order.customer?.email
            ?: throw IllegalStateException("Kunden mangler e-postadresse")

        val trackingToken = generateTrackingToken()
        val context = Context()

        context.setVariable("customerName", order.customer?.name)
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
            emailTemplateId = 1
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
            emailTemplateId = 2
        )
    }


    @Transactional
    fun trackEmailOpen(token: String) {
        emailRepository.updateEmailStatus(token)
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

        val message = mailSender.createMimeMessage()
        val helper = MimeMessageHelper(message, true, "UTF-8")

        helper.setFrom("Lia Mobilpleie <kontakt@mobilpleie.no>")
        helper.setTo(to)
        helper.setSubject(subject)
        helper.setText(htmlContent, true)

        mailSender.send(message)
    }
}
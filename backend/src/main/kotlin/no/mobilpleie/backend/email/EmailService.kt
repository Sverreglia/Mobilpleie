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


@Service
class EmailService (
    
    private val mailSender: JavaMailSender,
    private val templateEngine: TemplateEngine
    ) {



       private fun sendHtmlEmail(
            order: OrderResponse,
            subject: String,
            templateName: String,
            context: Context
        ) {

            val to = order.customer?.email
                ?: throw IllegalStateException("Kunden mangler e-postadresse")
            val htmlContent = templateEngine.process(
                templateName,
                context
            )

            val message = mailSender.createMimeMessage()
            val helper = MimeMessageHelper(message, true, "UTF-8")

            helper.setFrom("Lia Mobilpleie <kontakt@mobilpleie.no>")
            helper.setTo(to)
            helper.setSubject(subject)
            helper.setText(htmlContent, true)

            mailSender.send(message)
        }



        fun sendThankYouMail(order: OrderResponse) {
                    // Hent ordren fra databasen

            val context = Context()

            context.setVariable("customerName", order.customer?.name)

            


            sendHtmlEmail(
                order=order,
                subject="Takk for at du valgte oss!",
                templateName="thank-you",
                context
                )
        }


        fun sendOrderConfirmation(order: OrderResponse) {
            

            val context = Context()

            context.setVariable("order", order)

            
            sendHtmlEmail(
                order=order,
                subject="Takk for din bestilling.",
                templateName="order-confirmation",
                context
                )
        }



    }
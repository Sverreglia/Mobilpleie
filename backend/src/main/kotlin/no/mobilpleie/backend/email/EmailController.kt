package no.mobilpleie.backend.email

import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.*
import no.mobilpleie.backend.application.OrderApplicationService
import org.springframework.web.bind.annotation.CrossOrigin


@RestController
@RequestMapping("/api/email/send")
@CrossOrigin(
    origins = [
        "http://localhost:5173",
        "https://mobilpleie.no/ny/admin/"
    ]
)
class EmailController(
    private val orderApplicationService: OrderApplicationService
) {

    

    @PostMapping("/thank-you")
    fun sendThankYouMail(@RequestParam orderId: Int): ResponseEntity<String> {
        orderApplicationService.sendThankYouMail(orderId)

        return ResponseEntity.ok("Epost sendt.")
    }


    @PostMapping("/order-confirmation")
    fun sendOrderMail(@RequestParam orderId: Int): ResponseEntity<String> {
        orderApplicationService.sendOrderConfirmation(orderId)

        return ResponseEntity.ok("Epost sendt.")
    }
}

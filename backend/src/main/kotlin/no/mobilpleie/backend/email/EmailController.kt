package no.mobilpleie.backend.email

import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.*
import no.mobilpleie.backend.application.OrderApplicationService
import org.springframework.web.bind.annotation.CrossOrigin
import org.springframework.http.MediaType
import org.springframework.http.HttpHeaders
import java.util.Base64


@RestController
@RequestMapping("/api/email")
@CrossOrigin(
    origins = [
        "http://localhost:5173",
        "https://mobilpleie.no"
    ]
)
class EmailController(
    private val orderApplicationService: OrderApplicationService,
    
    private val emailService: EmailService
) {

    private val transparentPixel = Base64.getDecoder().decode(
        "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jXioAAAAASUVORK5CYII="
    )

    @PostMapping("/send/thank-you")
    fun sendThankYouMail(
        @RequestParam orderId: Int
    ): ResponseEntity<String> {
        orderApplicationService.sendThankYouMail(orderId)
        return ResponseEntity.ok("E-post sendt.")
    }

    @PostMapping("/send/order-confirmation")
    fun sendOrderMail(
        @RequestParam orderId: Int
    ): ResponseEntity<String> {
        orderApplicationService.sendOrderConfirmation(orderId)
        return ResponseEntity.ok("E-post sendt.")
    }

    @GetMapping("/track/order-confirmation/{token}")
    fun trackEmail(
        @PathVariable token: String
    ): ResponseEntity<ByteArray> {
        emailService.trackEmailOpen(token)

        return ResponseEntity.ok()
            .contentType(MediaType.IMAGE_PNG)
            .header(
                HttpHeaders.CACHE_CONTROL,
                "no-store, no-cache, must-revalidate"
            )
            .body(transparentPixel)
    }
}

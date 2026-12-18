package no.mobilpleie.backend.customerAuth

import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.GetMapping
import org.springframework.web.bind.annotation.PostMapping
import org.springframework.web.bind.annotation.RequestBody
import org.springframework.web.bind.annotation.RequestMapping
import org.springframework.web.bind.annotation.RequestParam
import org.springframework.web.bind.annotation.RestController
import org.springframework.web.servlet.view.RedirectView

import no.mobilpleie.backend.customerAuth.CustomerAuthService


@RestController
@RequestMapping("/api/customer-auth")
class CustomerAuthController(
    private val customerAuthService: CustomerAuthService
) {
    
    

    @PostMapping("/request")
    fun requestLogin(
        @RequestBody request: LoginRequest
    ): ResponseEntity<Void> {
        customerAuthService.createTokenAndSendEmail(request.email)

        return ResponseEntity.noContent().build()
    }



    @GetMapping("/login")
    fun login(@RequestParam token: String): RedirectView {

        customerAuthService.checkToken(token)

        
        val loginLink = "http://localhost:5173/min-side?token=$token"
        return RedirectView(loginLink)
    }
}
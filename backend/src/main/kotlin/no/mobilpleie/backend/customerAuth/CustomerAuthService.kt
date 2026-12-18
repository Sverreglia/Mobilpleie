package no.mobilpleie.backend.customerAuth
import java.security.MessageDigest
import java.security.SecureRandom
import java.util.Base64

import no.mobilpleie.backend.email.EmailService
import no.mobilpleie.backend.customer.CustomerService
import no.mobilpleie.backend.customerAuth.CustomerAuthRepository
import org.springframework.stereotype.Service





@Service
class CustomerAuthService(
    private val customerService: CustomerService,
    private val customerAuthRepository: CustomerAuthRepository,
    private val emailService: EmailService
) {
    fun checkToken(token: String): Int {
        // Lager samme hash som ble lagret i databasen
        val tokenHash = hashToken(token)

        val accountId = customerAuthRepository.checkToken(tokenHash)
            ?: throw RuntimeException("Ugyldig token")

        val updated = customerAuthRepository.consumeToken(tokenHash)

        if (updated != 1) {
            throw RuntimeException("Token er allerede brukt")
        }

        return accountId
    }


    fun getCustomerIdFromAccountId(accountId: Int): Int {
        return customerAuthRepository.getCustomerIdFromAccountId(accountId)
            ?: throw RuntimeException("Fant ingen kunde knyttet til kontoen")
    }




    fun createTokenAndSendEmail(email: String) {
        val token = generateToken()
        val tokenHash = hashToken(token)

        //Henter kundeiD for gjeldene epost
        val accountId = customerAuthRepository.getLoginAccountId(email)
            ?: throw RuntimeException("Fant ingen kunde med denne e-posten")

        //Setter inn ny token i tabell
        customerAuthRepository.insertToken(accountId, tokenHash)


        //Send epost med hashtoken
        emailService.sendLogin(token, email)
            
    }




    private fun generateToken(): String {
        val bytes = ByteArray(32)
        SecureRandom().nextBytes(bytes)

        return Base64.getUrlEncoder()
            .withoutPadding()
            .encodeToString(bytes)
    }

    private fun hashToken(token: String): String {
        val digest = MessageDigest.getInstance("SHA-256")
        val hash = digest.digest(token.toByteArray(Charsets.UTF_8))

        return hash.joinToString("") { "%02x".format(it) }
    }
}
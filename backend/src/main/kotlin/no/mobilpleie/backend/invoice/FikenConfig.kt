package no.mobilpleie.backend.invoice

import org.springframework.beans.factory.annotation.Value
import org.springframework.stereotype.Component

@Component
class FikenConfig(
    @Value("\${fiken.api.key:}")
    val apiToken: String,

    @Value("\${fiken.api.company-slug:}")
    val companySlug: String
) {
    init {
        require(apiToken.isNotBlank()) {
            "Fiken API key mangler! Sjekk application.properties."
        }

        require(companySlug.isNotBlank()) {
            "Fiken company slug mangler! Sjekk application.properties."
        }
    }
}
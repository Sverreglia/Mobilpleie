package no.mobilpleie.backend.StatensVegvesen

import org.springframework.beans.factory.annotation.Value
import org.springframework.stereotype.Component

@Component
class StatensVegvesenConfig(
    @Value("\${vegvesen.api.key:}")
    val apiToken: String
) {
    init {
        require(apiToken.isNotBlank()) {
            "Vegvesen API key mangler! Sjekk application.properties."
        }
    }
}
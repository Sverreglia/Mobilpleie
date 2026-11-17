package no.mobilpleie.backend.StatensVegvesen

import org.springframework.stereotype.Component
import org.springframework.beans.factory.annotation.Value

@Component
class VegvesenConfig(
    @Value("\${vegvesen.api.key:}")
    val apiKey: String
) {
    init {
        require(apiKey.isNotBlank()) {
            "Vegvesen API key mangler! " +
            "Sjekk application.properties. " +
            "vegvesen.api.key må defineres med en token."
        }
    }
}
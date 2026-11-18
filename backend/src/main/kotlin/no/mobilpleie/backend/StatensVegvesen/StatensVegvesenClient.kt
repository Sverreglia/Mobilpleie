
package no.mobilpleie.backend.StatensVegvesen

import tools.jackson.databind.JsonNode
import tools.jackson.databind.ObjectMapper
import org.springframework.beans.factory.annotation.Value
import org.springframework.stereotype.Service
import org.springframework.web.client.RestClient

import org.springframework.web.client.RestClientResponseException




@Service
class StatensVegvesenClient(
    
    private val statensVegvesenConfig: StatensVegvesenConfig,
    private val objectMapper: ObjectMapper
) {
    private val client = RestClient.create()
    private val apiToken = statensVegvesenConfig.apiToken
    
fun hentBilInfo(regnummer: String): JsonNode {
    val url = "https://www.vegvesen.no/ws/no/vegvesen/kjoretoy/felles/datautlevering/enkeltoppslag/kjoretoydata"

    return try {
        val response = client.get()
            .uri("$url?kjennemerke={regnummer}", regnummer.trim().uppercase())
            .header("SVV-Authorization", "Apikey $apiToken")
            .header("Accept", "application/json")
            .header("Accept-Encoding", "identity")
            .retrieve()
            .body(JsonNode::class.java)

        response ?: objectMapper.createObjectNode()
            .put("error", "Tomt svar fra Vegvesenet")

    } catch (e: Exception) {
        println("FEILTYPE: ${e.javaClass.name}")
        println("FEILMELDING: ${e.message}")
        e.printStackTrace()

        objectMapper.createObjectNode()
            .put("error", e.message ?: "Ukjent feil")
    }
}

}

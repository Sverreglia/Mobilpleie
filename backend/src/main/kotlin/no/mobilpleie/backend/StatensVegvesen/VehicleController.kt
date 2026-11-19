
package no.mobilpleie.backend.StatensVegvesen

import tools.jackson.databind.JsonNode
import org.springframework.web.bind.annotation.RestController
import org.springframework.web.bind.annotation.RequestMapping
import org.springframework.web.bind.annotation.GetMapping
import org.springframework.web.bind.annotation.PathVariable

@RestController
@RequestMapping("/api")

class VehicleController(
    private val statensVegvesenClient: StatensVegvesenClient
) {

    @GetMapping("/vehicles/{regnummer}")
    fun find(@PathVariable regnummer: String): JsonNode {
        return statensVegvesenClient.hentBilInfo(regnummer)
    }
}

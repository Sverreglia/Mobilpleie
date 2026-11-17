
package no.mobilpleie.backend.StatensVegvesen

import tools.jackson.databind.JsonNode
import org.springframework.web.bind.annotation.RestController
import org.springframework.web.bind.annotation.RequestMapping
import org.springframework.web.bind.annotation.GetMapping
import org.springframework.web.bind.annotation.CrossOrigin
import org.springframework.web.bind.annotation.PathVariable

@RestController
@RequestMapping("/api")
@CrossOrigin(
    origins = [
        "http://localhost:5173",
        "https://mobilpleie.no"
    ]
)
class StatensVegvesenController(
    private val statensVegvesenClient: StatensVegvesenClient
) {

    @GetMapping("/find/{regnummer}")
    fun find(@PathVariable regnummer: String): JsonNode {
        return statensVegvesenClient.hentBilInfo(regnummer)
    }
}

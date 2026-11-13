
package no.mobilpleie.backend.api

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
        "https://mobilpleie.no/ny/bestill/"
    ]
)
class BilController(
    private val bilService: BilService
) {

    @GetMapping("/find/{regnummer}")
    fun find(@PathVariable regnummer: String): JsonNode {
        return bilService.hentBilInfo(regnummer)
    }
}

package no.mobilpleie.backend.detailingService

import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.*
import org.springframework.web.bind.annotation.CrossOrigin


@RestController
@RequestMapping("/api/get/products")
@CrossOrigin(
    origins = [
        "http://localhost:5173",
        "https://mobilpleie.no/ny/bestill/"
    ]
)
class DetailingServiceController(
    private val serviceRepository: ServiceRepository
) {

    

    @GetMapping
    fun getServices(): List<ServiceRow> {
        return serviceRepository.getServices()
        
    }
}

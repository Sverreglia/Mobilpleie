package no.mobilpleie.backend.detailingService

import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.*
import org.springframework.web.bind.annotation.CrossOrigin

import no.mobilpleie.backend.detailingService.dto.DetailingResponse


@RestController
@RequestMapping("/api/products")
@CrossOrigin(
    origins = [
        "http://localhost:5173",
        "https://mobilpleie.no/ny/bestill/"
    ]
)
class DetailingServiceController(
    private val serviceRepository: ServiceRepository
) {

    
        //Returnerer alle tjenester
        @GetMapping
        fun getServices(): List<DetailingResponse> {
            return serviceRepository.getServices()
            
        }
    }

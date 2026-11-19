package no.mobilpleie.backend.detailingService

import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.*

import no.mobilpleie.backend.detailingService.dto.DetailingResponse


@RestController
@RequestMapping("/api/products")

class DetailingServiceController(
    private val serviceRepository: ServiceRepository
) {

    
        //Returnerer alle tjenester
        @GetMapping
        fun getServices(): List<DetailingResponse> {
            return serviceRepository.getServices()
            
        }
    }

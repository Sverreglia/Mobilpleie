package no.mobilpleie.backend.detailingService

import org.springframework.stereotype.Service
import no.mobilpleie.backend.detailingService.ServiceDetails as ServiceObjekt

//MÅ gi detailingServcie.Service eget navn, skapte konflikt med @Service annotasjon 

@Service
class DetailingService(
    private val serviceRepository: ServiceRepository
) {

    fun getServices(): List<ServiceRow> {
        return serviceRepository.getServices()
    }
}
package no.mobilpleie.backend.detailingService
import org.springframework.stereotype.Service
// import no.mobilpleie.backend.detailingService.dto.ServiceDetails as ServiceObjekt


import no.mobilpleie.backend.detailingService.dto.DetailingResponse
import no.mobilpleie.backend.detailingService.dto.ServiceDetailsProjection




//MÅ gi detailingServcie.Service eget navn, skapte konflikt med @Service annotasjon 

@Service
class DetailingService(
    private val serviceRepository: ServiceRepository
) {

    fun getServices(): List<DetailingResponse> {
        return serviceRepository.getServices()
    }



    fun getServiceDetails(carSize: Int, products: List<Int>): List<ServiceDetailsProjection> {
        return serviceRepository.getServiceDetails(carSize, products)
    }
}
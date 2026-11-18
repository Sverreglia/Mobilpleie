package no.mobilpleie.backend.detailingService

import no.mobilpleie.backend.customer.dto.Customer
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.data.jpa.repository.Query
import org.springframework.data.repository.query.Param
import org.springframework.stereotype.Repository

//Dto imports
import no.mobilpleie.backend.detailingService.dto.ServiceDetailsProjection
import no.mobilpleie.backend.detailingService.dto.ServiceEntity
import no.mobilpleie.backend.detailingService.dto.DetailingResponse




interface ServiceRepository :  JpaRepository<ServiceEntity, Int> {

    @Query(
        //Henter alle rader som samsvaerer med bilstørrelse -og tjeneste id
        value = """
            SELECT sp.id as id, sp.price as price, sp.duration_minutes as durationMinutes, s.id as serviceId, 
            s.name as ServiceName, vs.id as vehicleSizeId, vs.name as vehicleName 
            FROM service_prices as sp 
            INNER JOIN services as s ON sp.service_id = s.id
            INNER JOIN vehicle_sizes as vs ON sp.vehicle_size_id = vs.id
            WHERE s.id IN (:products) AND vs.id = :carSize
            """,
        nativeQuery = true
    )
    //Paramter av gitt type, metoden skal returnere en liste med type ServiceDetails
    fun getServiceDetails(
        @Param("carSize") carSize: Int, 
        @Param("products") products: List<Int>): List<ServiceDetailsProjection>


    @Query(
        value="""
            SELECT 
            sp.id as id, 
            sp.price as price, 
            sp.duration_minutes as durationMinutes, 
            s.id as serviceId, 
            s.name as ServiceName, 
            s.description,
            vs.id as vehicleSizeId, 
            vs.name as vehicleName 
            FROM service_prices as sp 
            INNER JOIN services as s ON sp.service_id = s.id
            INNER JOIN vehicle_sizes as vs ON sp.vehicle_size_id = vs.id
            
        
        
        
        """,

        nativeQuery = true
    )
    
    fun getServices(): List<DetailingResponse>
        
}

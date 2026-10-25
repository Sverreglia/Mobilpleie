package no.mobilpleie.backend.order

import no.mobilpleie.backend.customer.Customer
import no.mobilpleie.backend.customer.CustomerRepository
import no.mobilpleie.backend.detailingService.ServiceRepository
import no.mobilpleie.backend.detailingService.ServiceDetails

import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional


@Service
class OrderService (
    private val customerRepository: CustomerRepository,
    private val serviceRepository: ServiceRepository,
    private val orderRepository: OrderRepository,

    ){

    //Utfører database operasjoner, alle må lykkes for at endring skal skje
    //createOrder skal returnere et Order objekt
    //STEG 1, Sjekk om kunde finnes, returner kundeId, hvis ikke opprett kunde
    @Transactional
    fun createOrder(request: CreateOrderRequest): Order {
        val order: Order
        val products = request.products
        var customerId = customerRepository.getCustomerId(request.email)
            

        if (customerId == null) {
            //Opprett ny kunde i database, id autoincrement er på
            val newCustomer = Customer(
                request.name,
                request.email,
                request.number,
                request.address
            )

            customerRepository.insertNewCustomer(newCustomer)
            customerId = customerRepository.getCustomerId(request.email)
        }

        customerId = customerId ?: error("Kunne ikke finne eller opprette kunde")





        //STEG 2, Hent alle tjenester
        //Sjekk om tjenste og bilstørrelse Id finnes, returner stringen de peker på
        val services: List<ServiceDetails> = 
            serviceRepository.getServiceDetails(
                request.carSize,
                request.products
            )
         







        //STEG 3, insert ny ordre
        //STEG 4, isnert tjenester som peker til ordren
        //Oppretter et order objekt, med all riktig informasjon, klar for innsetting
        order = Order(
            customerId,
            request.message,

            request.appointmentAt,
            request.address,

            request.carModel,
            request.carSize,
            request.plate,
            request.termsAcceptetd,
            request.utilitesConfirmed
        )


      
        

        //sjekke at tjenste og størrles finnes, id som kobler sammen, prisen check
        //Kunde info check
        //INsert order i tabell
        val orderId: Long = orderRepository.save(order).id!!
        orderRepository.insertNewServiceLines(orderId, services.map { it.serviceId })
        



        //Email loggikk ------->



        



        return order
        
    }

}
package no.mobilpleie.backend.order

import no.mobilpleie.backend.customer.Customer
import no.mobilpleie.backend.customer.CustomerRepository
import no.mobilpleie.backend.detailingService.ServiceRepository
import no.mobilpleie.backend.detailingService.ServiceDetails

import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional

//DTO imports
import no.mobilpleie.backend.order.dto.CreateOrderRequest
import no.mobilpleie.backend.order.dto.OrderEntity
import no.mobilpleie.backend.order.dto.OrderRow

import no.mobilpleie.backend.order.dto.OrderResponse
import no.mobilpleie.backend.order.dto.CustomerResponse
import no.mobilpleie.backend.order.dto.ServiceResponse
import no.mobilpleie.backend.order.dto.EmailResponse







@Service
class OrderService (
    private val customerRepository: CustomerRepository,
    private val serviceRepository: ServiceRepository,
    private val orderRepository: OrderRepository

    ){

    //Utfører database operasjoner, alle må lykkes for at endring skal skje
    //createOrder skal returnere et Order objekt
    //STEG 1, Sjekk om kunde finnes, returner kundeId, hvis ikke opprett kunde
    @Transactional
    fun createOrder(request: CreateOrderRequest): OrderResponse {
        val order: OrderEntity

        val customerId = customerRepository.getCustomerId(request.email)
            ?: run {
                // Opprett ny kunde hvis kunden ikke finnes
                val newCustomer = Customer(
                    request.name,
                    request.email,
                    request.address,
                    request.number
                )

                customerRepository.insertNewCustomer(newCustomer)

                customerRepository.getCustomerId(request.email)
                    ?: error("Kunne ikke opprette kunde")
            }
            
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
        order = OrderEntity(
            customerId,
            request.message,

            request.appointmentAt,
            request.address,

            request.carModel,
            // request.carSize,
            request.plate,
            request.termsAcceptet,
            request.utilitesConfirmed
        )


        //sjekke at tjenste og størrles finnes, id som kobler sammen, prisen check
        //Kunde info check
        //Bruker save metode som er innebygd i JPA interfacet, for å enkelt returnere ordreIden etter innsetting
        //INsert order i tabell
        val orderId: Int = orderRepository.save(order).id!!
        
        orderRepository.insertNewServiceLines(
            orderId, 
            services.map { it.serviceId },
            request.carSize
            )
        

        //Send email ---> 
        return getOrder(orderId)
        
        
    }





    fun getOrders(): List<OrderResponse> {
    

        val orderRows: List<OrderRow> = orderRepository.getOrders()

        // Grupper alle rader etter orderId
        return mapOrderRowsToResponse(orderRows)

    
    }


    fun getOrder(
        id: Int
    ): OrderResponse {

        val orderRows: List<OrderRow> = orderRepository.getOrder(id)
        return mapOrderRowsToResponse(orderRows).first()
    }

    




    fun mapOrderRowsToResponse(
        rows: List<OrderRow>
    ): List<OrderResponse> {

        return rows.groupBy { it.orderId }.map { (id, row) ->

            var price = 0.0
            var duration = 0

            val firstRow = row.first()

            val customer = CustomerResponse(
                name = firstRow.customerName,
                email = firstRow.customerEmail,
                address = firstRow.customerAddress,
                phone = firstRow.customerPhone
            )

            val services = row
                .filter { it.servicePriceId != null }
                .distinctBy { it.servicePriceId }
                .map { serviceRow ->
                    ServiceResponse(
                        description = serviceRow.description,
                        bulletpoints = serviceRow.bulletpoints,
                        fiken_product_id = serviceRow.fiken_product_id,
                        serviceName = serviceRow.serviceName,
                        price = serviceRow.servicePrice,
                        durationMinutes = serviceRow.durationMinutes
                    )
                }

            for (service in services) {
                price += service.price ?: 0.0
                duration += service.durationMinutes ?: 0
            }

            val emails = row
                .filter { it.sentEmailId != null }
                .distinctBy { it.sentEmailId }
                .map { emailRow ->
                    EmailResponse(
                        status = emailRow.emailStatus,
                        templateName = emailRow.emailTemplateName,
                        openedAt = emailRow.emailOpenedAt
                    )
                }

            OrderResponse(
                orderId = id,
                carModel = firstRow.carModel,
                carSize = firstRow.carSize,
                orderStatus = firstRow.orderStatus,
                discount = firstRow.discount,
                notes = firstRow.notes,
                appointmentAt = firstRow.appointmentAt,
                serviceAddress = firstRow.serviceAddress,
                customer = customer,
                services = services,
                emails = emails,
                price = price,
                duration = duration
            )
        }
    }





    


    @Transactional
    fun updateOrderStatus(
        id: Int,
        status: String,
        ) {
        orderRepository.UpdateOrderStatus(id, status)
    }




    @Transactional
    fun DeleteOrder(
        id: Int,
    ) {
        orderRepository.DeleteOrder(id)
    }
}




package no.mobilpleie.backend.order

import no.mobilpleie.backend.customer.dto.Customer
import no.mobilpleie.backend.customer.CustomerService
import no.mobilpleie.backend.detailingService.DetailingService
import no.mobilpleie.backend.detailingService.dto.ServiceDetailsProjection

import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional

//DTO imports
import no.mobilpleie.backend.order.dto.CreateOrderRequest
import no.mobilpleie.backend.order.dto.OrderEntity
import no.mobilpleie.backend.order.dto.OrderProjection

//DTO imports for å bygge opp JSON som returnerer alle ordre
import no.mobilpleie.backend.order.dto.OrderResponse
import no.mobilpleie.backend.order.dto.OrderCustomerResponse
import no.mobilpleie.backend.order.dto.OrderServiceResponse
import no.mobilpleie.backend.order.dto.OrderEmailResponse




@Service
class OrderService (
    private val customerService: CustomerService,
    private val orderRepository: OrderRepository,
    private val detailingService: DetailingService

    ){

    //Utfører database operasjoner, alle må lykkes for at endring skal skje
    //createOrder skal returnere et Order objekt
    //STEG 1, Sjekk om kunde finnes, returner kundeId, hvis ikke opprett kunde
        @Transactional
        fun createOrder(request: CreateOrderRequest): OrderResponse {
            val order: OrderEntity

            val customerId = customerService.getCustomerId(request.email)
                ?: run {
                    // Opprett ny kunde hvis kunden ikke finnes
                    val newCustomer = Customer(
                        request.name,
                        request.email,
                        request.address,
                        request.number
                    )

                    customerService.insertNewCustomer(newCustomer)

                    customerService.getCustomerId(request.email)
                        ?: error("Kunne ikke opprette kunde")
                }
                
            //STEG 2, Hent alle tjenester
            //Sjekk om tjenste og bilstørrelse Id finnes, returner stringen de peker på
            val services: List<ServiceDetailsProjection> = 
                detailingService.getServiceDetails(request.carSize, request.products)
            


            //STEG 3, insert ny ordre
            //STEG 4, isnert tjenester som peker til ordren
            //Oppretter et order objekt, med all riktig informasjon, klar for innsetting
            //Bruker entity for å sende ordre, bruker innebygd JPA ettersom løsningen trenger Iden som blir opprettet
            
            order = OrderEntity(
                customerId = customerId,
                notes = request.message,

                appointmentAt = request.appointmentAt,
                service_address = request.address,

                carModel = request.carModel,
                carSize = request.carSize,
                licencePlate = request.plate,
                termsAccepted = request.termsAcceptet,
                utilitesAvailable = request.utilitesConfirmed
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
            

            return getOrder(orderId)
        
        
        }





    fun getOrders(): List<OrderResponse> {
    

        val orderRows: List<OrderProjection> = orderRepository.getOrders()

        // Grupper alle rader etter orderId
        return mapOrderRowsToResponse(orderRows)

    
    }


    fun getOrder(
        id: Int
    ): OrderResponse {

        val orderRows: List<OrderProjection> = orderRepository.getOrder(id)
        return mapOrderRowsToResponse(orderRows).first()
    }

    




    fun mapOrderRowsToResponse(
        rows: List<OrderProjection>
    ): List<OrderResponse> {

        return rows.groupBy { it.orderId }.map { (id, row) ->

            var price = 0.0
            var duration = 0

            val firstRow = row.first()

            val customer = OrderCustomerResponse(
                name = firstRow.customerName,
                email = firstRow.customerEmail,
                address = firstRow.customerAddress,
                phone = firstRow.customerPhone
            )

            val services = row
                .filter { it.servicePriceId != null }
                .distinctBy { it.servicePriceId }
                .map { serviceRow ->
                    OrderServiceResponse(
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
                    OrderEmailResponse(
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
                duration = duration,
                invoice_created = firstRow.invoice_created
            )
        }
    }





    


    @Transactional
    fun updateOrderStatus(
        id: Int,
        status: String,
        notes: String
        ) {
        
            val allowedStatuses = listOf(
                "upcoming",
                "completed",
                "cancelled"
            )
            if (status !in allowedStatuses) {
                throw IllegalArgumentException("Illegal status update")
            }

            orderRepository.updateOrderStatus(id, status, notes)
    }


    @Transactional
    fun updateOrderAppointment(
        id: Int,
        appointment: String
        
        ) {
        
            orderRepository.updateOrderAppointment(id, appointment)
    }




    @Transactional
    fun DeleteOrder(
        id: Int,
    ) {
        orderRepository.deleteOrder(id)
    }


    @Transactional
    fun setInvoiceCreated(bool: Boolean, orderId: Int) {
        orderRepository.setInvoiceCreated(bool, orderId)
    }





    fun getCustomerOrders(
        id: Int
    ): List<OrderResponse> {

        val orderRows: List<OrderProjection> = orderRepository.getCustomerOrders(id)
        return mapOrderRowsToResponse(orderRows)
    }
}




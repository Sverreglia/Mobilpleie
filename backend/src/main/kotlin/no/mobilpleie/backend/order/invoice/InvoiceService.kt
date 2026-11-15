package no.mobilpleie.backend.order.invoice

import org.springframework.stereotype.Service
import no.mobilpleie.backend.order.OrderRepository
import no.mobilpleie.backend.order.OrderResponse
import no.mobilpleie.backend.order.OrderService

@Service
class InvoiceService(
    private val fikenClient: FikenClient,
    private val orderRepository: OrderRepository,
    private val orderService: OrderService
) {

    fun createDraft(orderId: Int): InvoiceResponse {
        val order: OrderResponse = orderService.getOrder(orderId)
        val invoiceProducts: List<Long> = order.services.map { service ->
            service.fiken_product_id
        }
        

        //Sjekker om kunde finnes med å bruke fikenClient klassen sine metoder

        

                // Hent kundeinformasjon
        val customerInfo = order.customer
            ?: throw RuntimeException("Ordren mangler kundeinformasjon")

        // Hent e-post
        val email = customerInfo.email
            ?: throw RuntimeException("Kunden mangler e-postadresse")

        val name = customerInfo.name
            ?: throw RuntimeException("Kunden mangler navn")

        val phone = customerInfo.phone
            ?: throw RuntimeException("Kunden mangler telefonnummer")

        val address = customerInfo.address
            ?: throw RuntimeException("Kunden mangler adresse")




        val customerId = fikenClient.getCustomerIdByEmail(email)
        ?: run {
            val customer = FikenContactRequest(
                name = name,
                email = email,
                phoneNumber = phone,
                customer = true,
                
                address = Address(
                    streetAddress = address,
                    
                    
                    country = "Norway"
                ),
                currency = "NOK",
                language = "Norwegian",
                daysUntilInvoicingDueDate = "14",
                discount = null
            )

            fikenClient.createCustomer(customer)
        }


        val invoiceLines: List<InvoiceDraftLine> = order.services.map { service ->
            InvoiceDraftLine(
                productId = service.fiken_product_id,
                description = service.serviceName ?: "Bilpleietjeneste",
                   
                vatType = "OUTSIDE",
                quantity = 1.0
            )
        }




        //Oppretter objektet som skal sendes til fiken
        val invoiceDraftRequest = InvoiceDraftRequest(
            customerId = customerId,
            daysUntilDueDate = 14,
            currency = "NOK",
            type = "invoice",
            lines = invoiceLines
        )

        

        return fikenClient.createDraft(invoiceDraftRequest)
        

        // 5. Hent fakturautkastet

        
    }




    fun getServiceDetails(): List<ProductResponse> {
        return fikenClient.getServices()
    }
}








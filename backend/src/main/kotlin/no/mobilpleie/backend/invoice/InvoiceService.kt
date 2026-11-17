package no.mobilpleie.backend.invoice

import org.springframework.stereotype.Service

import no.mobilpleie.backend.order.OrderService

//DTO imports
import no.mobilpleie.backend.order.dto.OrderResponse

import no.mobilpleie.backend.invoice.dto.InvoiceResponse
import no.mobilpleie.backend.invoice.dto.FikenContactRequest
import no.mobilpleie.backend.invoice.dto.InvoiceDraftLine
import no.mobilpleie.backend.invoice.dto.InvoiceDraftRequest
import no.mobilpleie.backend.invoice.dto.ProductResponse
import no.mobilpleie.backend.invoice.dto.Address




 

@Service
class InvoiceService(
    private val fikenClient: FikenClient
) {
    //Metoden trenger først et objekt av typen OrderResponse
    fun createDraft(order: OrderResponse): InvoiceResponse {
        val invoiceProducts: List<Long> = order.services.map { service ->
            service.fiken_product_id
        }
        
        //Må først sjekke at ikke disse verdiene er null
        val customerInfo = order.customer
            ?: throw RuntimeException("Ordren mangler kundeinformasjon")

        val email = customerInfo.email
            ?: throw RuntimeException("Kunden mangler e-postadresse")

        val name = customerInfo.name
            ?: throw RuntimeException("Kunden mangler navn")

        val phone = customerInfo.phone
            ?: throw RuntimeException("Kunden mangler telefonnummer")

        val address = customerInfo.address
            ?: throw RuntimeException("Kunden mangler adresse")




        //Prøver å hente kundenummer fra fiken, hvis ikke opprettes en ny kunde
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




        //Oppretter en liste med produktlinjer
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
        
    }



    //Metode for å hente alle tjenester som er lagt til i fiken, kan brukes ved videreutvikling
    fun getServiceDetails(): List<ProductResponse> {
        return fikenClient.getServices()
    }
}








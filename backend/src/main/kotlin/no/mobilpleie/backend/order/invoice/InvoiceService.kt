package no.mobilpleie.backend.order.invoice

import org.springframework.stereotype.Service
import no.mobilpleie.backend.order.OrderRepository
import no.mobilpleie.backend.order.SingleOrder

@Service
class InvoiceService(
    private val fikenClient: FikenClient,
    private val orderRepository: OrderRepository
) {

    fun createDraft(orderId: Int): InvoiceResponse {
        val order: SingleOrder = orderRepository.getOrder(orderId)
        val invoiceProducts: List<InvoiceDraftLine> = listOf(
            InvoiceDraftLine(
                description = "Innvendig bilpleie",
                unitPrice = 1500.0,
                vatType = "OUTSIDE",
                quantity = 1.0
                
            )
        )
        

        //Sjekker om kunde finnes med å bruke fikenClient klassen sine metoder
        val customerId = fikenClient.getCustomerIdByEmail(order.email)
        ?: run {
            val customer = FikenContactRequest(
                name = order.name,
                email = order.email,
                phoneNumber = order.phone_number,
                customer = true,
                
                address = Address(
                    streetAddress = order.address,
                    
                    
                    country = "Norway"
                ),
                currency = "NOK",
                language = "Norwegian",
                daysUntilInvoicingDueDate = "14",
                discount = null
            )

            fikenClient.createCustomer(customer)
        }






        //Oppretter objektet som skal sendes til fiken
        val invoiceDraftRequest = InvoiceDraftRequest(
            customerId = customerId,
            daysUntilDueDate = 14,
            currency = "NOK",
            type = "invoice",
            lines = invoiceProducts
        )

        return fikenClient.createDraft(invoiceDraftRequest)
        

        // 5. Hent fakturautkastet

        
    }
}








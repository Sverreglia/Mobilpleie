package no.mobilpleie.backend.application

//Service imports
import no.mobilpleie.backend.order.OrderService
import no.mobilpleie.backend.invoice.InvoiceService

//DTO imports
import no.mobilpleie.backend.order.dto.OrderResponse
import no.mobilpleie.backend.order.dto.CreateOrderRequest
import org.springframework.stereotype.Service


@Service
class InvoiceApplicationService (
    private val orderService: OrderService,
    private val invoiceService: InvoiceService
) {
    
    fun createInvoiceDraft(orderId: Int) {
        val order = orderService.getOrder(orderId);
        invoiceService.createDraft(order)  
        orderService.setInvoiceCreated(true, orderId)    
        
        
        
    }
    
}
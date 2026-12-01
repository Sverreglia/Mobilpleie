package no.mobilpleie.backend.application

//Service imports
import no.mobilpleie.backend.order.OrderService
import no.mobilpleie.backend.invoice.InvoiceService

//DTO imports
import no.mobilpleie.backend.order.dto.OrderResponse
import no.mobilpleie.backend.order.dto.CreateOrderRequest
import org.springframework.stereotype.Service 
import no.mobilpleie.backend.invoice.dto.CreateInvoiceRequest


@Service
class InvoiceApplicationService (
    private val orderService: OrderService,
    private val invoiceService: InvoiceService
) {
    
    fun createInvoiceDraft(request: CreateInvoiceRequest) {
        val order = orderService.getOrder(request.id)

        invoiceService.createDraft(order, request)

        orderService.setInvoiceCreated(true, request.id)
    }
    
}
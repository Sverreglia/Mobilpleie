package no.mobilpleie.backend.order
import no.mobilpleie.backend.order.invoice.InvoiceService
import no.mobilpleie.backend.order.invoice.InvoiceResponse
import no.mobilpleie.backend.order.invoice.ProductResponse


import org.springframework.web.bind.annotation.RestController
import org.springframework.web.bind.annotation.RequestMapping
import org.springframework.web.bind.annotation.PostMapping
import org.springframework.web.bind.annotation.GetMapping
import org.springframework.web.bind.annotation.PatchMapping
import org.springframework.web.bind.annotation.DeleteMapping

import org.springframework.web.bind.annotation.PathVariable


import org.springframework.web.bind.annotation.RequestBody
import org.springframework.web.bind.annotation.CrossOrigin

data class UpdateOrderStatus(
    val status: String
)


data class CreateInvoiceRequest(
    val id: Int
)







//Når et objekt av OrderController opprettes, vil Spring automatisk injisere et objekt av type OrderService
//Normalt sett må dette gjøres manuelt i vanlig OOP, men i spring skjer det automatisk 
@RestController
@RequestMapping("/api")
@CrossOrigin(origins = ["http://localhost:5173"])
class OrderController(
    private val orderService: OrderService,
    private val invoiceService: InvoiceService
) {
    //RequestBody er annotasjon som ber spring hente data fra https forespørselen sin payload
    //Denne dataen blir automatisk satt inn i konstruktøren til et objekt av typen CreateOrderRequest
    //Derfor må body sine verdier samsvare med egenskapene til CreateOrderReqeust 
    @PostMapping("/order")
    fun recieve(
        
        @RequestBody request: CreateOrderRequest
    ): String {
        
        orderService.createOrder(request)

        return "Bestilling motatt!"
    }


    @PostMapping("/invoice")
    fun createInvoiceDraft(
        @RequestBody request: CreateInvoiceRequest
    ): InvoiceResponse {
        return invoiceService.createDraft(request.id)
    }

    // @PostMapping("/invoice/draft")
    // fun showInvoiceDraft(
    //     @RequestBody request: CreateInvoiceRequest
    // ): InvoiceResponse {
    //     return invoiceService.showDraft(request.id)
    // }

    @GetMapping("/services")
    fun getServices(): List<ProductResponse> {

        return invoiceService.getServiceDetails()
    }




    @GetMapping("/orders")
    fun sendOrders(): List<OrderResponse> {

        return orderService.getOrders()
    }



    @GetMapping("/order/{id}")
    fun getOrder(
        @PathVariable id: Int
    ): OrderResponse {

        return orderService.getOrder(id)
    }




    @PatchMapping("/update/{id}")
    fun updateOrder(
        @PathVariable id: Int,
        @RequestBody request: UpdateOrderStatus
    ): String {
        orderService.updateOrderStatus(id, request.status)
        return "Bestilling oppdatert.."
        
    }




    @DeleteMapping("delete/{id}")
    fun DeleteOrder(
        @PathVariable id: Int,
    ) {
        orderService.DeleteOrder(id)
    }
    }
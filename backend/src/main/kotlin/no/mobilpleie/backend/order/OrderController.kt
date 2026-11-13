package no.mobilpleie.backend.order
import no.mobilpleie.backend.order.invoice.InvoiceService
import no.mobilpleie.backend.order.invoice.InvoiceResponse
import no.mobilpleie.backend.order.invoice.ProductResponse
import no.mobilpleie.backend.application.OrderApplicationService
import no.mobilpleie.backend.email.EmailService


import org.springframework.web.bind.annotation.RestController
import org.springframework.web.bind.annotation.RequestMapping
import org.springframework.web.bind.annotation.PostMapping
import org.springframework.web.bind.annotation.GetMapping
import org.springframework.web.bind.annotation.PatchMapping
import org.springframework.web.bind.annotation.DeleteMapping
import org.springframework.http.ResponseEntity
import org.springframework.http.HttpStatus

import org.springframework.web.bind.annotation.PathVariable


import org.springframework.web.bind.annotation.RequestBody
import org.springframework.web.bind.annotation.CrossOrigin
import org.springframework.security.access.prepost.PreAuthorize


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
@CrossOrigin(
    origins = [
        "http://localhost:5173",
        "https://mobilpleie.no"
    ]
)

class OrderController(
    private val orderService: OrderService,
    private val invoiceService: InvoiceService,
    private val orderApplicationService: OrderApplicationService
   
) {
    //RequestBody er annotasjon som ber spring hente data fra https forespørselen sin payload
    //Denne dataen blir automatisk satt inn i konstruktøren til et objekt av typen CreateOrderRequest
    //Derfor må body sine verdier samsvare med egenskapene til CreateOrderReqeust 
    @PostMapping("/order")
    fun recieve(
        
        @RequestBody request: CreateOrderRequest
    ): ResponseEntity<Void> {
        
        orderApplicationService.createOrderAndSendEmail(request)
        
        //Sender HTTP 201 CREATED for å vise at ordren ble opprettet
        return ResponseEntity
            .status(HttpStatus.CREATED)
            .build()
            
    }



    //API ENDEPUNKTER UNDER SKAL KUN VÆRE TILGJENGELIGE FOR ADMIN SIDE

    @PreAuthorize("hasRole('ADMIN')")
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

    // @GetMapping("/services")
    // fun getServices(): List<ProductResponse> {

    //     return invoiceService.getServiceDetails()
    // }




    @GetMapping("/orders")
    @PreAuthorize("hasRole('ADMIN')")
    fun sendOrders(): List<OrderResponse> {

        return orderService.getOrders()
    }



    @GetMapping("/order/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    fun getOrder(
        @PathVariable id: Int
    ): OrderResponse {

        return orderService.getOrder(id)
    }




    @PatchMapping("/order/update/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    fun updateOrder(
        @PathVariable id: Int,
        @RequestBody request: UpdateOrderStatus
    ): String {
        orderService.updateOrderStatus(id, request.status)
        return "Bestilling oppdatert.."
        
    }




    @DeleteMapping("delete/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    fun DeleteOrder(
        @PathVariable id: Int,
    ) {
        orderService.DeleteOrder(id)
    }
    }
package no.mobilpleie.backend.order
import no.mobilpleie.backend.invoice.dto.InvoiceResponse
import no.mobilpleie.backend.invoice.dto.ProductResponse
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

//DTO imports
import no.mobilpleie.backend.order.dto.CreateOrderRequest
import no.mobilpleie.backend.order.dto.OrderResponse



data class UpdateOrderStatus(
    val status: String,
    val notes: String? = null
)

data class UpdateOrderAppointment(
    val appointmentAt: String
)


//Når et objekt av OrderController opprettes, vil Spring automatisk injisere et objekt av type OrderService
//Normalt sett må dette gjøres manuelt i vanlig OOP, men i spring skjer det automatisk 
@RestController
@RequestMapping("/api/orders")


class OrderController(
    private val orderService: OrderService,
    private val orderApplicationService: OrderApplicationService
   
) {
    //RequestBody er annotasjon som ber spring hente data fra https forespørselen sin payload
    //Denne dataen blir automatisk satt inn i konstruktøren til et objekt av typen CreateOrderRequest
    //Derfor må body sine verdier samsvare med egenskapene til CreateOrderReqeust 
    //Opprette EN ordre
    @PostMapping
    fun createOrder(
        
        @RequestBody request: CreateOrderRequest
    ): ResponseEntity<Void> {
        
        orderApplicationService.createOrderAndSendEmail(request)
        
        //Sender HTTP 201 CREATED for å vise at ordren ble opprettet
        return ResponseEntity
            .status(HttpStatus.CREATED)
            .build()
            
    }



    //API ENDEPUNKTER UNDER SKAL KUN VÆRE TILGJENGELIGE FOR ADMIN SIDE
    //Henter alle ordre
    @GetMapping
    fun sendOrders(): List<OrderResponse> {

        return orderService.getOrders()
    }



    //Henter bestemt ordre
    @GetMapping("/{id}")
    fun getOrder(
        @PathVariable id: Int
    ): OrderResponse {

        return orderService.getOrder(id)
    }



    //Oppdaterer ordreStatus
    // Oppdatere ordrestatus
    @PatchMapping("/{id}/status")
    fun updateOrderStatus(
        @PathVariable id: Int,
        @RequestBody request: UpdateOrderStatus
    ): String {
        orderService.updateOrderStatus(
            id,
            request.status,
            request.notes ?: ""
        )

        return "Ordrestatus oppdatert"
    }




    // Oppdatere avtaletidspunkt
    @PatchMapping("/{id}/appointment")
    fun updateOrderAppointment(
        @PathVariable id: Int,
        @RequestBody request: UpdateOrderAppointment
    ): String {
        orderService.updateOrderAppointment(
            id,
            request.appointmentAt
        )

        return "Avtaletidspunkt oppdatert"
    }

    



    //Sleetter en ordre
    @DeleteMapping("/{id}")
    fun DeleteOrder(
        @PathVariable id: Int,
    ) {
        orderService.DeleteOrder(id)
    }
    }
package no.mobilpleie.backend.application

import no.mobilpleie.backend.email.EmailService
import no.mobilpleie.backend.order.OrderService
import no.mobilpleie.backend.order.OrderResponse
import no.mobilpleie.backend.order.CreateOrderRequest
import org.springframework.stereotype.Service



@Service
class OrderApplicationService (
    private val emailService: EmailService,
    private val orderService: OrderService
    ) {
        
        //Oppretter OG sender epost 
        fun createOrderAndSendEmail(request: CreateOrderRequest) {
            val order: OrderResponse = orderService.createOrder(request)
            emailService.sendOrderConfirmation(order)
        }




        fun sendOrderConfirmation(orderId: Int) {
            val order: OrderResponse = orderService.getOrder(orderId)
            emailService.sendOrderConfirmation(order)
        }




        fun sendThankYouMail(orderId: Int) {
            val order: OrderResponse = orderService.getOrder(orderId)
            emailService.sendThankYouMail(order)
        }




    }
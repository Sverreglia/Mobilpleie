package no.mobilpleie.backend.application

import org.springframework.stereotype.Service

//Service imports
import no.mobilpleie.backend.email.EmailService
import no.mobilpleie.backend.order.OrderService

//DTO imports
import no.mobilpleie.backend.order.dto.OrderResponse
import no.mobilpleie.backend.order.dto.CreateOrderRequest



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
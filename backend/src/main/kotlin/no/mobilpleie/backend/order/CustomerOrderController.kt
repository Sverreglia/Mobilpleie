package no.mobilpleie.backend.order

import no.mobilpleie.backend.order.dto.OrderResponse
import no.mobilpleie.backend.customerAuth.CustomerAuthService
import org.springframework.web.bind.annotation.*

@RestController
@RequestMapping("/api/customer/orders")
class CustomerOrderController(
    private val orderService: OrderService,
    private val customerAuthService: CustomerAuthService
) {

    @GetMapping
    fun getCustomerOrders(
        @RequestHeader("Authorization") authorization: String
    ): List<OrderResponse> {

        val token = authorization.removePrefix("Bearer ").trim()

        val accountId = customerAuthService.checkToken(token)
        val customerId = customerAuthService.getCustomerIdFromAccountId(accountId)
            

        return orderService.getCustomerOrders(customerId)
    }
}
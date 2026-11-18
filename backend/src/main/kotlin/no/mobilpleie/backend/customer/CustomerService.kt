package no.mobilpleie.backend.customer

import org.springframework.stereotype.Service

import no.mobilpleie.backend.customer.dto.Customer
import no.mobilpleie.backend.customer.CustomerRepository

@Service
class CustomerService(
    private val customerRepository: CustomerRepository
) {
    fun getCustomerId(email: String): Int? {
        return customerRepository.getCustomerId(email)
    }

    fun insertNewCustomer(customer: Customer) {
        customerRepository.insertNewCustomer(customer)
    }
}
package no.mobilpleie.backend.order
import no.mobilpleie.backend.order.invoice.FikenContactRequest

interface SingleOrder {
    val name: String 
    val customerId: Int
    val email: String
    val address: String
    val phone_number: String

    val customer: FikenContactRequest

}
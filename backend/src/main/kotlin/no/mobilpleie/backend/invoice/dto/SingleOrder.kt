package no.mobilpleie.backend.invoice.dto


interface SingleOrder {
    val name: String 
    val customerId: Int
    val email: String
    val address: String
    val phone_number: String

    val customer: FikenContactRequest

}
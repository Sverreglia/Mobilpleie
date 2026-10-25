package no.mobilpleie.backend.customer
import jakarta.persistence.Entity
import jakarta.persistence.Id
import jakarta.persistence.GeneratedValue
import jakarta.persistence.GenerationType



@Entity 
class Customer(
    // val customerId: Int,
    val name: String,
    val email: String,
    val address: String,
    val phone: String
) {

    
}
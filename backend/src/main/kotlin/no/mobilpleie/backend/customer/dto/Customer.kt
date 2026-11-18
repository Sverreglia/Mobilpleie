package no.mobilpleie.backend.customer.dto

import jakarta.persistence.Entity
import jakarta.persistence.Table
import jakarta.persistence.Id
import jakarta.persistence.GeneratedValue
import jakarta.persistence.GenerationType
import jakarta.persistence.Column

@Entity
@Table(name = "customers")
class Customer(
    val name: String,
    val email: String,
    val address: String,
    val phone_number: String,

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    val customerId: Int? = null
)


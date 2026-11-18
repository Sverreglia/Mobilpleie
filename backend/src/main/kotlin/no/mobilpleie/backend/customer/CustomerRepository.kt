package no.mobilpleie.backend.customer

import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.stereotype.Repository
import org.springframework.data.jpa.repository.Query
import org.springframework.data.jpa.repository.Modifying
import org.springframework.data.repository.query.Param

import no.mobilpleie.backend.customer.dto.Customer

interface CustomerRepository : JpaRepository<Customer, Int>{
    @Query(
        value ="SELECT id FROM customers WHERE email = :email",
        nativeQuery = true     
    )

    //@param sier til spring at parameteren skal brukes i sql spørringen over, samtidig som parametern lagres som en string variabel kalt email 
    fun getCustomerId(@Param("email") email: String): Int?

    @Modifying
    @Query(
        value = "INSERT INTO customers (name, phone_number, email, address) VALUES (:#{#customer.name}, :#{#customer.phone_number}, :#{#customer.email}, :#{#customer.address})",
        nativeQuery = true
    )
        
    fun insertNewCustomer(@Param("customer") customer: Customer): Int?
    
}
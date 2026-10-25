package no.mobilpleie.backend.customer

import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.stereotype.Repository
import org.springframework.data.jpa.repository.Query
import org.springframework.data.jpa.repository.Modifying
import org.springframework.data.repository.query.Param

interface CustomerRepository : JpaRepository<Customer, Long>{
    @Query(
        value ="SELECT id FROM customers WHERE epost = :email",
        nativeQuery = true     
    )

    //@param sier til spring at parameteren skal brukes i sql spørringen over, samtidig som parametern lagres som en string variabel kalt email 
    fun getCustomerId(@Param("email") email: String): Long?

    @Modifying
    @Query(
        value = "INSERT INTO customers (name, phone, email) VALUES (:#{#customer.name}, :#{#customer.phone}, :#{#customer.email})",
        nativeQuery = true
    )
        
    fun insertNewCustomer(@Param("customer") customer: Customer): Long?
    
}
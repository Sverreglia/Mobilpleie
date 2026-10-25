interface customerRepository : JpaRepository<Customer, Long>(
    val customer: Customer
) {

    @Query(
        value ="SELECT id FROM customers WHERE epost = :email",
        nativeQuery = true     
    )

    //@param sier til spring at parameteren skal brukes i sql spørringen over, samtidig som parametern lagres som en string variabel kalt email 
    fun getCustomerId(@Param("email") email: String): Long?


    @Query(
        value = "INSERT INTO customers (name, phone, email) VALUES (:name, :phone, :email)",
        nativeQuery = true
    )
        
    fun insertNewCustomer(@param("customer") customer: Customer): Long?
    
}
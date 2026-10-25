package no.mobilpleie.backend.order

import org.springframework.stereotype.Repository
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.data.jpa.repository.Modifying
import org.springframework.data.jpa.repository.Query
import org.springframework.data.repository.query.Param


@Repository
interface OrderRepository : JpaRepository<Orders, Long> {

//Egen spørring for læring, men mer komplisert å få returnert order id som ble opprettet
    // @Query(
    //     value = """
    //         INSERT INTO orders
    //         (customer_id, appointment_at, service_address, message_id, source, terms_accepted, utilities_available)
    //         VALUES (:#{#order.customerId}), (:#{order.appointment_at}), 
    //         (:#{order.}), (:#{order.message}), (:#{order.message}), (:#{order.message})

    //     """
    //     nativeQuery = true
    // )

    // fun insertNewOrder(@Param("") order: Order)





  @Modifying
    @Query(
        value = """
            INSERT INTO order_items (
                order_id,
                service_price_id,
                price,
                duration_minutes
            )
            SELECT
                :orderId,
                sp.id,
                sp.price,
                sp.duration_minutes
            FROM service_prices AS sp
            WHERE sp.service_id IN (:products)
           
        """,
        nativeQuery = true
    )
    fun insertNewServiceLines(
        @Param("orderId") orderId: Int,
        @Param("products") products: List<Long>,
    ): Int

}
//Objekt opprettes til denne som siste steg før sending til database, definerer som entity da denne dataten vil være lik som tabell i database

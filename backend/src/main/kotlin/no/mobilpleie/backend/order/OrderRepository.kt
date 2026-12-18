package no.mobilpleie.backend.order

import org.springframework.stereotype.Repository
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.data.jpa.repository.Modifying
import org.springframework.data.jpa.repository.Query
import org.springframework.data.repository.query.Param

//DTO imports
import no.mobilpleie.backend.order.dto.OrderEntity
import no.mobilpleie.backend.order.dto.OrderProjection

//Her bruker jeg JPA, som tillater bruk av parameterisert spørring. Slik unngår jeg SQL injection, da jeg får spørringen til å tolke parameteren som en hel verdi.

@Repository
interface OrderRepository : JpaRepository<OrderEntity, Int> {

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
            AND sp.vehicle_size_id = :carSize
           
        """,
        nativeQuery = true
    )
    fun insertNewServiceLines(
        @Param("orderId") orderId: Int,
        @Param("products") products: List<Long>,
        @Param("carSize") carSize: Int
    ): Int









    @Query(
        value = """
                SELECT
            -- Ordre
            o.id AS order_id,
            o.created_at AS order_created_at,
            o.car_model,
            o.car_size,
            o.status AS order_status,
            o.discount,
            o.notes,
            o.appointment_at,
            o.service_address,
            o.invoice_created,

            -- Kunde
            c.id AS customer_id,
            c.name AS customer_name,
            c.phone_number AS customer_phone,
            c.email AS customer_email,
            c.address AS customer_address,

            -- Tjenester
            s.description as description,
            sp.fiken_product_id AS fiken_product_id,
            sp.id AS service_price_id,
            sp.price AS service_price,
            sp.duration_minutes,
            s.id AS service_id,
            s.name AS service_name,

            -- E-post
            se.id AS sent_email_id,
            se.status AS email_status,
            et.id AS email_template_id,
            et.name AS email_template_name,
            eo.opened_at AS email_opened_at

        FROM orders AS o

        LEFT JOIN customers AS c
            ON o.customer_id = c.id

        LEFT JOIN order_items AS oi
            ON o.id = oi.order_id

        LEFT JOIN service_prices AS sp
            ON oi.service_price_id = sp.id

        LEFT JOIN services AS s
            ON sp.service_id = s.id

        LEFT JOIN sent_emails AS se
            ON o.id = se.order_id

        LEFT JOIN email_templates AS et
            ON se.email_template_id = et.id

        LEFT JOIN email_opened AS eo
            ON se.id = eo.sent_email_id;

        """,

        nativeQuery = true
    )
    fun getOrders(): List<OrderProjection>



    
    @Modifying
    //Legger til notater, dersom andre notater er skrevet, legges de nye til, istedet for å overskrive
    @Query (
         """
            UPDATE orders
            SET status = :status,
            admin_notes = CASE
                WHEN :notes IS NULL OR TRIM(:notes) = '' THEN admin_notes
                WHEN admin_notes IS NULL OR admin_notes = '' THEN :notes
                ELSE CONCAT(admin_notes, '\n', :notes)
            END
            WHERE id = :id
        """,

        nativeQuery = true
    )
    fun updateOrderStatus(
        @Param("id") id: Int,
        @Param("status") status: String,
        @Param("notes") notes: String
    ) 




    @Modifying
    //Legger til notater, dersom andre notater er skrevet, legges de nye til, istedet for å overskrive
    @Query (
         """
            UPDATE orders
            SET appointment_at = :appointment
            WHERE id = :id
        """,

        nativeQuery = true
    )
    fun updateOrderAppointment(
        @Param("id") id: Int,
        @Param("appointment") appointment: String,
        
    ) 





    @Modifying
    @Query (
        """
            DELETE FROM orders WHERE id = :id;


        """,

        nativeQuery = true
    )
    fun deleteOrder(
        @Param("id") id: Int,
    )






    @Query(
        """
              SELECT
            -- Ordre
            o.id AS order_id,
            o.created_at AS order_created_at,
            o.car_model,
            o.car_size,
            o.status AS order_status,
            o.discount,
            o.notes,
            o.appointment_at,
            o.service_address,
            o.invoice_created,

            -- Kunde
            c.id AS customer_id,
            c.name AS customer_name,
            c.phone_number AS customer_phone,
            c.email AS customer_email,
            c.address AS customer_address,

            -- Tjenester
            sp.fiken_product_id AS fiken_product_id,
            sp.id AS service_price_id,
            sp.price AS service_price,
            sp.duration_minutes,
            s.id AS service_id,
            s.name AS service_name

            -- E-post
            

        FROM orders AS o

        LEFT JOIN customers AS c
            ON o.customer_id = c.id

        LEFT JOIN order_items AS oi
            ON o.id = oi.order_id

        LEFT JOIN service_prices AS sp
            ON oi.service_price_id = sp.id

        LEFT JOIN services AS s
            ON sp.service_id = s.id

        
            WHERE o.id = :id;

        """,
        nativeQuery = true
    )
    fun getOrder(
        @Param("id") id: Int
    ): List<OrderProjection>


    @Modifying
    @Query(
        """
            UPDATE orders
                SET invoice_created = :bool
                WHERE id = :orderId
        """,
        nativeQuery=true
    )

    fun setInvoiceCreated(
        @Param("bool") bool: Boolean,
        @Param("orderId") orderId: Int
    )




    //MIN SIDE SPØRRINGER ---------------------------------------------

    @Query(
        value = """
                SELECT
            -- Ordre
            o.id AS order_id,
            o.created_at AS order_created_at,
            o.car_model,
            o.car_size,
            o.status AS order_status,
            o.discount,
            o.notes,
            o.appointment_at,
            o.service_address,
            o.invoice_created,

            -- Kunde
            c.id AS customer_id,
            c.name AS customer_name,
            c.phone_number AS customer_phone,
            c.email AS customer_email,
            c.address AS customer_address,

            -- Tjenester
            s.description as description,
            sp.fiken_product_id AS fiken_product_id,
            sp.id AS service_price_id,
            sp.price AS service_price,
            sp.duration_minutes,
            s.id AS service_id,
            s.name AS service_name,

            -- E-post
            se.id AS sent_email_id,
            se.status AS email_status,
            et.id AS email_template_id,
            et.name AS email_template_name,
            eo.opened_at AS email_opened_at

        FROM orders AS o

        LEFT JOIN customers AS c
            ON o.customer_id = c.id

        LEFT JOIN order_items AS oi
            ON o.id = oi.order_id

        LEFT JOIN service_prices AS sp
            ON oi.service_price_id = sp.id

        LEFT JOIN services AS s
            ON sp.service_id = s.id

        LEFT JOIN sent_emails AS se
            ON o.id = se.order_id

        LEFT JOIN email_templates AS et
            ON se.email_template_id = et.id

        LEFT JOIN email_opened AS eo
            ON se.id = eo.sent_email_id

        where c.id = :customerId

        """,

        nativeQuery = true
    )
    fun getCustomerOrders(@Param("customerId") customerId: Int ): List<OrderProjection>
    
    

}
//Objekt opprettes til denne som siste steg før sending til database, definerer som entity da denne dataten vil være lik som tabell i database








package no.mobilpleie.backend.order.dto


import jakarta.persistence.*
import jakarta.persistence.Id
import jakarta.persistence.Column
import jakarta.persistence.GeneratedValue
import jakarta.persistence.GenerationType
import java.time.LocalDateTime
import java.math.BigDecimal


//Objekt opprettes til denne som siste steg før sending til database, definerer som entity da denne dataten vil være lik som tabell i database
@Entity
@Table(name = "orders")
class OrderEntity (
    val customerId: Int,	

	val carModel: String,
	val carSize: Int,
	val licencePlate: String,

	
	//Her skal ikke info om kunden lagres, bare selve Id
	val notes: String,

	val appointmentAt: LocalDateTime?,
	val service_address: String,
	val message_id: Int? = null,
	
	


	

	// val products: List<Long>,


	val termsAccepted: Boolean,

	val admin_notes: String? = "",
	@Column(name = "utilities_available")
	val utilitesAvailable: Boolean,

	val discount: BigDecimal = BigDecimal.ZERO,
	val source: String = "nettside",
	val invoice_created: Boolean? = null,
	

	@Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    var id: Int? = null
) {

}



package no.mobilpleie.backend.order


import jakarta.persistence.Entity
import jakarta.persistence.Id
import jakarta.persistence.GeneratedValue
import jakarta.persistence.GenerationType
import java.time.LocalDateTime
//Objekt opprettes til denne som siste steg før sending til database, definerer som entity da denne dataten vil være lik som tabell i database
@Entity
class Order (

    val customerId: Long,
	//Her skal ikke info om kunden lagres, bare selve Id
	val notes: String,

	val appointmentAt: LocalDateTime,
	val serviceAddress: String,



	val carModel: String,
	val carSize: Long,
	val plate: String,

	// val products: List<Long>,


	val termsAcceptetd: Boolean,
	val utilitesConfirmed: Boolean,

	val discount: Long = 0,
	val source: String = "nettside",

	@Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    var id: Long? = null
) {

}
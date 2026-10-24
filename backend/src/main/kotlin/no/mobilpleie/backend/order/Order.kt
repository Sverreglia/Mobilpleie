
//Objekt opprettes til denne som siste steg før sending til database
class Order (

    val customerId: Int,
	//Her skal ikke info om kunden lagres, bare selve Id

	val message: String,

	val carModel: String,
	val carSize: Int,
	val plate: String,

	val products: List<String>,


	val termsAcceptetd: Boolean,
	val utilitesConfirmed: Boolean

) {

}
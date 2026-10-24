class CreateOrderRequest(
    val customerId: Int,
	val name: String,
	val address: String,
	val number: Int,
	val email: String,


	val message: String,

	val carModel: String,
	val carSize: Int,
	val plate: String,

	val products: List<String>,


	val termsAcceptetd: Boolean,
	val utilitesConfirmed: Boolean
)
package no.mobilpleie.backend.order.invoice


data class FikenContactRequest (
    val name: String,
    val email: String?,
    val organizationNumber: String? = null,
    val phoneNumber: String?,
    val customer: Boolean,
    val supplier: String? = null,
    val address: Address?,
    val currency: String? = null,
    val language: String? = null,
    val daysUntilInvoicingDueDate: String? = null,
    val discount: String? = null
)

data class Address(
    val streetAddress: String? = null,
    val postalCode: String? = null,
    val city: String? = null,
    val country: String? = null
)
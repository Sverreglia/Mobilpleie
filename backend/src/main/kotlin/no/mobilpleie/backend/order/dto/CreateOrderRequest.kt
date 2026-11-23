package no.mobilpleie.backend.order.dto


import jakarta.validation.constraints.NotBlank
import jakarta.validation.constraints.Email
import jakarta.validation.constraints.Positive
import jakarta.validation.constraints.NotEmpty
import jakarta.validation.constraints.AssertTrue
import jakarta.validation.constraints.Pattern
import java.time.LocalDateTime




data class CreateOrderRequest(

    val customerId: Int?,

    @field:NotBlank(message = "Navn kan ikke være tomt")
    val name: String,

    @field:NotBlank(message = "Adresse kan ikke være tom")
    val address: String,

    @field:Pattern(
		regexp = "[0-9]{8}",
		message = "Telefonnummer må være 8 tall")
    val number: String,

    @field:NotBlank(message = "E-post kan ikke være tom")
    @field:Email(message = "Ugyldig e-postadresse")
    val email: String,

    val message: String,

    @field:NotBlank(message = "Bilmodell må oppgis")
    val carModel: String,

    @field:Positive(message = "Bilstørrelse må være positiv")
    val carSize: Int,

    @field:NotBlank(message = "Registreringsnummer må oppgis")
    val plate: String,

    @field:NotEmpty(message = "Du må velge minst ett produkt")
    val products: List<Int>,

    @field:AssertTrue(message = "Vilkårene må godkjennes")
    val termsAcceptet: Boolean,

    @field:AssertTrue(message = "Du må bekrefte informasjonen")
    val utilitesConfirmed: Boolean,

	  val appointmentAt: LocalDateTime? = null
)
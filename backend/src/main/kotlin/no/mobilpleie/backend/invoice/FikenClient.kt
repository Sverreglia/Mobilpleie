
package no.mobilpleie.backend.invoice

// import com.fasterxml.jackson.databind.JsonNode
import org.springframework.beans.factory.annotation.Value
import org.springframework.http.MediaType
import org.springframework.stereotype.Service
import org.springframework.web.client.RestClient
import org.springframework.core.ParameterizedTypeReference

//DTO Imports
import no.mobilpleie.backend.invoice.dto.InvoiceResponse
import no.mobilpleie.backend.invoice.dto.InvoiceDraftRequest
import no.mobilpleie.backend.invoice.dto.FikenContactRequest
import no.mobilpleie.backend.invoice.dto.ProductResponse
import no.mobilpleie.backend.invoice.dto.Contact


import no.mobilpleie.backend.invoice.FikenConfig


@Service
class FikenClient(
    
    private val fikenConfig: FikenConfig

) {
    //Oppretter objekt som lar backend kommunisere med eksterne API endepunkter via http
    private val client = RestClient.create()
    private val apiToken = fikenConfig.apiToken
    private val companySlug = fikenConfig.companySlug


    fun createDraft(request: InvoiceDraftRequest): InvoiceResponse {

        val response = client.post()
            .uri("https://api.fiken.no/api/v2/companies/$companySlug/invoices/drafts")
            .header("Authorization", "Bearer $apiToken")
            .contentType(MediaType.APPLICATION_JSON)
            .body(request)
            .retrieve()
            .toBodilessEntity()

        println("FIKEN STATUS: ${response.statusCode}")
        println("FIKEN HEADERS: ${response.headers}")

        val location = response.headers.location
            ?: throw RuntimeException("Fiken returnerte ingen Location-header")

        val draftId = location.path
            .trimEnd('/')
            .substringAfterLast('/')
            .toLong()

        println("FIKEN DRAFT ID: $draftId")

        return getDraft(draftId)
    }



    fun getCustomerIdByEmail(email: String): Long? {

        val contacts = client.get()
            .uri { uriBuilder ->
                uriBuilder
                    .scheme("https")
                    .host("api.fiken.no")
                    .path("/api/v2/companies/{companySlug}/contacts")
                    .queryParam("email", email)
                    .queryParam("customer", true)
                    .build(companySlug)
            }
            .header("Authorization", "Bearer $apiToken")
            .retrieve()
            .body(Array<Contact>::class.java)

        return contacts?.firstOrNull()?.contactId
    }


    fun createCustomer(newContact: FikenContactRequest): Long {

        val response = client.post()
            .uri { uriBuilder ->
                uriBuilder
                    .scheme("https")
                    .host("api.fiken.no")
                    .path("/api/v2/companies/{companySlug}/contacts")
                    .build(companySlug)
            }
            .header("Authorization", "Bearer $apiToken")
            .contentType(MediaType.APPLICATION_JSON)
            .body(newContact)
            .retrieve()
            .toBodilessEntity()

        val location = response.headers.location
            ?: throw RuntimeException("Fiken returnerte ingen Location-header")

        return location.path
            .trimEnd('/')
            .substringAfterLast('/')
            .toLong()
    }




    fun getDraft(draftId: Long): InvoiceResponse {
        return client.get()
        .uri { uriBuilder ->
            uriBuilder
                .scheme("https")
                .host("api.fiken.no")
                .path("/api/v2/companies/{companySlug}/invoices/drafts/{draftId}")
                .build(companySlug, draftId)
        }
        .header("Authorization", "Bearer $apiToken")
        .retrieve()
        .body(InvoiceResponse::class.java)
        ?: throw RuntimeException("Fiken returnerte ikke noe fakturautkast")
    }




    fun getServices(): List<ProductResponse> {
        return client.get()
            .uri { uriBuilder ->
                uriBuilder
                    .scheme("https")
                    .host("api.fiken.no")
                    .path("/api/v2/companies/{companySlug}/products")
                    .queryParam("page", 0)
                    .queryParam("pageSize", 100)
                    .build(companySlug)
            }
            .header("Authorization", "Bearer $apiToken")
            .retrieve()
            .body(object : ParameterizedTypeReference<List<ProductResponse>>() {})
            ?: throw RuntimeException("Tom respons fra Fiken")
    }
}

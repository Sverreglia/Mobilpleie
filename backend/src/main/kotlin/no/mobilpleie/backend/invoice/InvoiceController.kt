package no.mobilpleie.backend.invoice

import org.springframework.web.bind.annotation.RestController
import org.springframework.web.bind.annotation.PostMapping
import org.springframework.web.bind.annotation.RequestBody
import org.springframework.web.bind.annotation.RequestMapping

import org.springframework.security.access.prepost.PreAuthorize

//Service 
import no.mobilpleie.backend.application.InvoiceApplicationService

//DTO imports
import no.mobilpleie.backend.invoice.dto.CreateInvoiceRequest
import no.mobilpleie.backend.invoice.dto.InvoiceResponse


@RestController
@RequestMapping("/api")
class InvoiceController(
    private val invoiceApplicationService: InvoiceApplicationService
) {

    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping("/invoices")
    fun createInvoiceDraft(
        @RequestBody request: CreateInvoiceRequest
    ) {

        return invoiceApplicationService.createInvoiceDraft(request.id)
    }
}

package no.mobilpleie.backend

import org.springframework.boot.autoconfigure.SpringBootApplication
import org.springframework.boot.runApplication
import org.springframework.web.bind.annotation.*

@SpringBootApplication
class BackendApplication

fun main(args: Array<String>) {
	runApplication<BackendApplication>(*args)
}

data class Bestilling (
	val tjenesteId: Int,  
) 


data class Order (
	

	
) {






}


@RestController
@RequestMapping("/api")
class OrderHandler(

) {
	@PostMapping("/bestilling")
	fun motta(@RequestBody bestilling: Bestilling): String {
			


	}

}

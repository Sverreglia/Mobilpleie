@Service
class OrderService (
    private val customerRepository: CustomerRepository,
    private val serviceRepository: ServiceRepository,
    private val orderRepository: OrderRepository,

){

    //Utfører database operasjoner, alle må lykkes for at endring skal skje
    //createOrder skal returnere et Order objekt
    @Transactional
    fun createOrder(request: CreateOrderRequest): Order {
        val order: Order
        val products = request.products
        val customerId = customerRepository.getCustomerId(request.email)
        

        if (customerId == null) {
            //Opprett ny kunde i database, id autoincrement er på
            val newCustomer = Customer(
                request.name,
                request.email,
                request.phone,
                request.address
            )

            customerRepository.insertNewCustomer(newCustomer);
        }

        //Sjekk om tjenste og bilstørrelse Id finnes, returner stringen de peker på
        val services: List<ServiceDetails> = 
            serviceRepository.getServiceDetails(
                request.carSize,
                request.products
            )
         

        //Oppretter et order objekt, med all riktig informasjon, klar for innsetting
        order = Order(
            customerId,
            message,
            carModel,
            carSize,
            plate,
            products,
            termsAcceptetd,
            utilitesConfirmed
        )
        

        //sjekke at tjenste og størrles finnes, id som kobler sammen, prisen check
        //Kunde info check
        //INsert order i tabell
        orderRepository.insertNewOrder(order)



        //Email loggikk ------->



        



        
        return order
    }

}
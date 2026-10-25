Interface OrderRepository : JpaRepository<Order, Long> {

//SPØRRING OSM SETTER INN ORDER DETAILJER

    insertNewOrder(@Param("") order: Order)
}
import type Customer from "./Customer"
import type Product from "./Product"

interface OrderService {
    serviceName : string;
    price : number;
    duration : number;
    

}


export default interface Order {
    orderId: number;
    created_at: string;
    appointment_at: string;
    carModel: string;
    status: string;
    discount: number;

    //Produkter
    services: Product[];

    //Kundeinfo
    customer: Customer;

    
    
    //Total
    duration: number;
    price: number;

    //Mail status
}
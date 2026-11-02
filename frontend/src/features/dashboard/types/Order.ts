import type Customer from "./Customer"
import type Product from "./Product"

interface OrderService {
    name : string;
    price : number;
    duration : number;
    

}


export default interface Order {
    id: number;
    created_at: string;
    appointment_at: string;
    car_model: string;
    status: string;
    discount: number;

    //Produkter
    products: Product[];

    //Kundeinfo
    customer: Customer;

    
    
    //Total
    duration: number;
    price: number;

    //Mail status
}
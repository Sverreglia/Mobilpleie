import type Customer from "./Customer"
import type Product from "./Product"
import type Email from "./Email"

// interface OrderService {
//     serviceName : string;
//     price : number;
//     duration : number;
    

// }


export default interface Order {
    orderId: number;
    created_at: string;
    appointmentAt: string;
    carModel: string;
    carSize: String;
    discount: number;
    orderStatus: string;
    notes: string;
    //Produkter
    services: Product[];

    //Kundeinfo
    customer: Customer;

    emails: Email[];
    
    //Total
    duration: number;
    price: number;
    invoice_created: boolean;

    //Mail status
}



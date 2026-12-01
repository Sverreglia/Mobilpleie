export default interface AdditionalService {
    id: number;
    name: string;
    description: string;
    category: string;
    icon: string;
    cost: {
        [key: number]: number;
    };
}
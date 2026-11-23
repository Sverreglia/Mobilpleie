
//Definerer interface, slik at komponenten kunn fungerer med type Service som argument 
export default interface Service {
    upgradeFrom?: number[];
    additionalFor?: number[];

    additionalServices: string;
    id: number;
    name: string;
    description: string;
    keypoints: string[];
    imagePath: string;
    cost: {
        size: {
            liten: {
                price: number;
                duration: number;
            };
            mellomstor: {
                price: number;
                duration: number;
            };
            stor: {
                price: number;
                duration: number;
            };
        };
    };
}


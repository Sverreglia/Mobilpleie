import type Service from "./Service";
import ceramicImage from "@/assets/images/pricing/ceramic.jpg"
import interiorImage from "@/assets/images/pricing/interior.jpeg"
import exteriorImage from "@/assets/images/pricing/exterior.jpeg"
import polishImage from "@/assets/images/pricing/polish.jpeg"
import insideOutImage from "@/assets/images/pricing/insideout.jpg"
import premiumImage from "@/assets/images/pricing/premium.jpeg"


const services: Service[] = [
    {
        id: 1,
        name: "Innvendig vask",
        description: "Grundig innvendig vask av bilen.",
        keypoints: [
            "Grundig Støvsuging",
            " Vask Av Matter",
            " Vask Av Overflater & Paneler",
            " Skjoldfri Vindusvask",
            "Dørstolper og karmer"
        ],
        imagePath: interiorImage,
        upgradeFrom: [],
        additionalFor: [3, 4, 5, 6],
        additionalServices: "innvendig",
        cost: {
            size: {
                liten: {
                    price: 800,
                    duration: 1
                },
                mellomstor: {
                    price: 1190,
                    duration: 2.5
                },
                stor: {
                    price: 1200,
                    duration: 3
                }
            }
        }
    },
    {
        id: 5,
        name: "Utvendig + innvendig vask",
        description: "Grundig innvendig og utvendig vask av bilen.",
        keypoints: [
            "Innvendig rengjøring",
            "Støvsuging",
            "Utvendig håndvask",
            "Vask av felger og dekk",
            "Lakkbeskyttelse"
        ],
        imagePath: insideOutImage,
        upgradeFrom: [],
        additionalFor: [],
        additionalServices: "innvendig",
        cost: {
            size: {
                liten: {
                    price: 800,
                    duration: 1
                },
                mellomstor: {
                    price: 1590,
                    duration: 3
                },
                stor: {
                    price: 1200,
                    duration: 3
                }
            }
        }
    },
    {
        id: 4,
        name: "Maskinpolering",
        description: "Maskinpolering som gir lakken økt glans og fjerner lette vaskeriper og ujevnheter.",
        keypoints: [
            "Grundig forvask",
            "Mekanisk rens",
            "Maskinpolering",
            "Fjerning av lette vaskeriper",
            "Økt glans"
        ],
        imagePath: polishImage,
        upgradeFrom: [4],
        additionalFor: [1],
        additionalServices: "utvendig",
        cost: {
            size: {
                liten: {
                    price: 800,
                    duration: 1
                },
                mellomstor: {
                    price: 2850,
                    duration: 3.5
                },
                stor: {
                    price: 1200,
                    duration: 3
                }
            }
        }
    },
    {
        id: 2,
        name: "Utvendig vask",
        description: "Grundig utvendig vask med avfetting, håndvask og beskyttelse.",
        keypoints: [
            "Grundig forvask",
            "Avfetting",
            "Håndvask",
            "Vask av felger og dekk",
            "Dekkshine",
            "Lakkbeskyttelse"
        ],
        imagePath: exteriorImage,
        upgradeFrom: [],
        additionalFor: [1],
        additionalServices: "utvendig",
        cost: {
            size: {
                liten: {
                    price: 800,
                    duration: 1
                },
                mellomstor: {
                    price: 590,
                    duration: 1
                },
                stor: {
                    price: 1200,
                    duration: 3
                }
            }
        }
    },
    {
        id: 3,
        name: "Premium utvendig vask",
        description: "Grundig utvendig vask med ekstra behandling av lakken for å fjerne forurensninger.",
        keypoints: [
            "Grundig utvendig vask",
            "Fjerning av metallpartikler",
            "Fjerning av flyverust",
            "Fjerning av nupper i lakken",
            "Clay-behandling"
        ],
        imagePath: premiumImage,
        upgradeFrom: [4, 2],
        additionalFor: [1],
        additionalServices: "utvendig",
        cost: {
            size: {
                liten: {
                    price: 800,
                    duration: 1
                },
                mellomstor: {
                    price: 1290,
                    duration: 1.5
                },
                stor: {
                    price: 1200,
                    duration: 3
                }
            }
        }
    },
    {
        id: 9,
        name: "Keramisk lakkforsegling",
        description: "Lakkfornyelse med maskinpolering og keramisk beskyttelse.",
        keypoints: [
            "Grundig utvendig vask",
            "Dekontaminering",
            "2-stegs maskinpolering",
            "Fjerning av vaskeriper",
            "Keramisk lakkforsegling",
            "Beskyttelse i opptil 2 år"
        ],
        imagePath: ceramicImage,
        upgradeFrom: [2, 3, 4, 5],
        additionalFor: [1],
        additionalServices: "utvendig",
        cost: {
            size: {
                liten: {
                    price: 800,
                    duration: 1
                },
                mellomstor: {
                    price: 7000,
                    duration: 7
                },
                stor: {
                    price: 1200,
                    duration: 3
                }
            }
        }
    }
];

export default services;
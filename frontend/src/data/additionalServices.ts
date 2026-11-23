import type AdditionalService from "./additionalService";



const additionalServices: AdditionalService[] = [
    {
        id: 10,
        name: "Seterens",
        description: "Dyp rens av 5x seter",
        category: "innvendig",
        cost: {
            1: 1000,
            2: 1000
        }
    },
    {
        id: 17,
        name: "Sprayforsegling",
        description: "Påføring av foresegling med opp til 6mnd beskyttelse og glans.",
        category: "utvendig",
        cost: {
            1: 500,
            2: 600
        }
    },
    {
        id: 16,
        name: "Clay-behandling",
        description: "Fjener 90% av brune flekker, fastbrent metallpartikler, nupper i lakk. Gir en glatt lakk, forsterker voksbeskyttelse.",
        category: "utvendig",
        cost: {
            1: 700,
            2: 750
        }
    },
    {
        id: 15,
        name: "Tepperens",
        description: "Grundig rens av bilens tepper og gulvmatter.",
        category: "innvendig",
        cost: {
           
            1: 1000,
            2: 1000
        }
    },

    {
        id: 6,
        name: "Skinnpleie",
        description: "Skånsom rengjøring og beskyttlese av 5x ekte skinnseter",
        category: "innvendig",
        cost: {
           
            1: 700,
            2: 700
        }
    },

    
    {
        id: 7,
        name: "Motorvask",
        description: "Skånsom rengjøring av motorrommet + påføring av plastfornyer.",
        category: "utvendig",
        cost: {
            
            1: 500,
            2: 500
        }
    },
    {
        id: 13,
        name: "Frontlyktpolish",
        description: "x2 våtsliping og polering av frontlykter + 1 år keramisk forsegling",
        category: "utvendig",
        cost: {
           
            1: 1000,
            2: 1000
        }
    },
    {
        id: 14,
        name: "Innvendig vindusvask",
        description: "Grundig rengjøring av alle vinduer innvendig.",
        category: "utvendig",
        cost: {
            1: 350,
            2: 400
        }
    }
];

export default additionalServices;
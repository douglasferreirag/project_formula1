import fastify from "fastify";
import cors from "@fastify/cors";

const server = fastify({logger: true});

// associar o cors ao servidor.

server.register(cors,{

    origin: "*",
    

});

const teams = [

    { 
        id: 1,
        name: "Ferrari",
        base: "Maranello, Italy"
    },

    { 
        id: 2,
        name: "McLaren",
        base: "Woking, United Kingdom"
    },

    { 
        id: 3,
        name: "Oracle Red Bull Racing",
        base: "Milton Keynes, United Kingdom"
    },

    { 
        id: 4,
        name: "Mercedes-AMG Petronas",
        base: "Brackley, United Kingdom"
    },

    { 
        id: 5,
        name: "Aston Martin Aramco",
        base: "Silverstone, United Kingdom"
    },

    { 
        id: 6,
        name: "BWT Alpine F1 Team",
        base: "Enstone, United Kingdom"
    },

    { 
        id: 7,
        name: "Williams Racing",
        base: "Grove, United Kingdom"
    },

    { 
        id: 8,
        name: "Haas F1 Team",
        base: "Kannapolis, United States"
    },

    { 
        id: 9,
        name: "Visa Cash App Racing Bulls",
        base: "Faenza, Italy"
    },

    { 
        id: 10,
        name: "Audi F1 Team",
        base: "Hinwil, Switzerland"
    },

    { 
        id: 11,
        name: "Cadillac F1 Team",
        base: "United States"
    }

];

const drivers = [

        { 

            id: 1,
            name: "Lewis Hamilton",
            team: "Ferrari"

        },

       { 

            id: 2,
            name: "Lando Norris",
            team: "McLaren"

        },

        { 

            id: 3,
            name: "Max Verstappen",
            team: "Oracle Red Bull Racing"

        }

    ];

server.get("/teams", async(request,response) =>{

    response.type("application/json").code(200);

    return {teams};

} );

server.get("/drivers", async(request,response) =>{

    response.type("application/json").code(200);

    return {drivers};

} );

interface DriverParams{

    id: string
}


server.get<{Params:DriverParams}>("/drivers/:id",async (request,response) => {

    const id = parseInt(request.params.id);

    const driver = drivers.find(d => d.id === id );

    if(!driver){

        response.type("application/json").code(404);

        return {message: "Driver Not Found!"};

    }else {

        response.type("application/json").code(200);

        return {driver};

    }

})



server.listen({port: 3333}, () =>{

    console.log("Server init");

} );

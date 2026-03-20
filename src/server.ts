import fastify from "fastify";

const server = fastify({logger: true});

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

server.listen({port: 3333}, () =>{

    console.log("Server init");

} );

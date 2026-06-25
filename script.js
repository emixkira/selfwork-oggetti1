let persona = {


    nome: "Emiliano",

    cognome: "Aquilini",

    eta: 26,



    presentati: function() {


        console.log(
            "Ciao, sono " 
            + this.nome 
            + " " 
            + this.cognome 
            + " ed ho " 
            + this.eta 
            + " anni"
        );


    }


};



persona.presentati();
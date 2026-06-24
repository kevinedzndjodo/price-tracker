/*Exercice 1 — Pair ou Impair

Crée une variable nombre. Affiche dans la console si ce nombre est pair ou impair.*/

/*let nombre = 5;

if (nombre % 2 === 0) {
    console.log(nombre + " est pair");
} else {
    console.log(nombre + " est impair");
}


//Exercice 2 — Majeur ou Mineur

//Crée une variable age. Affiche si la personne est majeure ou mineure.

let age = 18;

if (age >= 18) {
    console.log("La personne est majeure");
} else {
    console.log("La personne est mineure");
}

//Exercice 3 — Note en mention

//Crée une variable note (sur 20). Affiche la mention correspondante selon la note.

let note = 16;

if (note >= 16) {
    console.log("Très bien");
} else if (note >= 14) {
    console.log("Bien");
} else if (note >= 12) {
    console.log("Assez bien");
} else if (note >= 10) {
    console.log("Passable");
} else {
    console.log("Insuffisant");
}


//Exercice 4 — Météo

//Crée une variable temperature. Affiche un message selon la température :

//En dessous de 15° → "Il fait froid"
//Entre 15 et 25° → "Il fait bon"
//Au dessus de 25° → "Il fait chaud"

let temperature = 20;

if (temperature < 15) {
    console.log("Il fait froid");
} else if (temperature >= 15 && temperature <= 25) {
    console.log("Il fait bon");
} else {
    console.log("Il fait chaud");
}


//Exercice 5 — Service Streamly

//Crée une variable service (ex: "netflix"). Affiche le prix en FCFA selon le service choisi.
let service = "Netflix";

let serviceLowerCase = service.toLowerCase();

switch (serviceLowerCase) {
    case "netflix":
        console.log("Le prix de Netflix est de 1000 FCFA par mois.");
        break;
    case "disney+":
        console.log("Le prix de Disney+ est de 800 FCFA par mois.");
        break;
    case "prime":
        console.log("Le prix de Prime est de 1200 FCFA par mois.");
        break;
    default:
        console.log("Service non reconnu.");
}

/*Exercice 6 — Connexion simple

Crée deux variables email et motDePasse. Affiche un message selon les cas :

Les deux sont corrects → "Connexion réussie"
Email correct mais mauvais mot de passe → "Mot de passe incorrect"
Sinon → "Utilisateur introuvable"*/
/*
let email = "user@example.com";
let motDePasse = "password";

if (email === "user@example.com" && motDePasse === "password") {
    console.log("Connexion réussie");
} else if (email === "user@example.com" && motDePasse !== "password") {
    console.log("Mot de passe incorrect");
} else {
    console.log("Utilisateur introuvable");
}
*/
//Exercice 7 — Réduction Streamly

/*Crée deux variables : service et anciennete (nombre de mois). Si le client a plus de 3 mois d'ancienneté, il a 10% de réduction sur le prix. Affiche le prix final.*/

let anciennete = 4;
let service = "Netflix";


let serviceLowerCase = service.toLowerCase();

switch (serviceLowerCase) {
    case "netflix":
        let prixNetflix = 1000;
        if (anciennete > 3) {
            prixNetflix *= 0.9; // Appliquer une réduction de 10%
        }
        console.log("Le prix final de Netflix est de " + prixNetflix + " FCFA par mois.");
        break;
    case "disney+":
        let prixDisney = 800;
        if (anciennete > 3) {
            prixDisney *= 0.9; // Appliquer une réduction de 10%
        }
        console.log("Le prix final de Disney+ est de " + prixDisney + " FCFA par mois.");
        break;
    case "prime":
        let prixPrime = 1200;
        if (anciennete > 3) {
            prixPrime *= 0.9; // Appliquer une réduction de 10%
        }
        console.log("Le prix final de Prime est de " + prixPrime + " FCFA par mois.");
        break;
    default:
        console.log("Vous n'êtes pas éligible pour une réduction.");
}


//Exercice 8 — Jour de la semaine

//Crée une variable jour (ex: "lundi"). Affiche si c'est un jour de semaine ou le week-end.

let jour = "lundi";

switch (jour) {
    case "lundi":
    case "mardi":
    case "mercredi":
    case "jeudi":
    case "vendredi":
        console.log("C'est un jour de semaine.");
        break;
    case "samedi":
    case "dimanche":
        console.log("C'est le week-end.");
        break;
    default:
        console.log("Pas un jour de la semaine.");
}
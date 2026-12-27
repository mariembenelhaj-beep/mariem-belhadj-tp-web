// Mode sombre / clair
var btn = document.getElementById("btn");

btn.onclick = function () {
    document.body.classList.toggle("sombre");
};

// Afficher / masquer les compétences
var btnc = document.getElementById("btnc");
var liste = document.getElementById("liste-comp");

btnc.onclick = function () {
    liste.classList.toggle("cache");
};

// Validation du formulaire
var formulaire = document.getElementById("formulaire");
var resultat = document.getElementById("resultat");

// Retourne true si le texte contient seulement des lettres et des espaces
function estAlphabetique(texte) {
    for (var i = 0; i < texte.length; i++) {
        var c = texte.charAt(i).toLowerCase();
        if ((c < "a" || c > "z") && c != " ") {
            return false;
        }
    }
    return true;
}

formulaire.onsubmit = function () {
    var nom = document.getElementById("nom").value.trim();
    var email = document.getElementById("email").value.trim();
    var message = document.getElementById("message").value.trim();

    if (nom == "" || email == "" || message == "") {
        alert("Veuillez remplir tous les champs.");
    } else if (!estAlphabetique(nom)) {
        alert("Le nom doit contenir seulement des lettres.");
    } else {
        alert("Merci " + nom + ", votre message est valide.");
    }

    return false; 
};

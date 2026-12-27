var liste = document.getElementById("liste");
var champ = document.getElementById("tache");

function enregistrer() {
    localStorage.setItem("liste", liste.innerHTML);
    var faites = liste.getElementsByClassName("fait").length;
    document.getElementById("compteur").textContent = liste.children.length - faites;
}

liste.innerHTML = localStorage.getItem("liste");
enregistrer();

document.getElementById("formulaire").onsubmit = function () {
    if (champ.value.trim() == "") {
        alert("Écrivez une tâche.");
    } else {
        var li = document.createElement("li");
        li.textContent = champ.value;
        li.innerHTML += " <button>Terminer</button> <button>Supprimer</button>";
        liste.appendChild(li);
        champ.value = "";
        enregistrer();
    }
    return false;
};

liste.onclick = function (event) {
    var bouton = event.target;
    if (bouton.textContent == "Terminer") {
        bouton.parentElement.className = "fait";
    }
    if (bouton.textContent == "Supprimer") {
        bouton.parentElement.remove();
    }
    enregistrer();
};

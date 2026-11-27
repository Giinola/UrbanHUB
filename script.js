const formulaire = document.getElementById('formulaire-signalement');
const categorie = document.getElementById('cat');
const localisation = document.getElementById('loc');
const description = document.getElementById('desc');
const photo = document.getElementById('photo');
const message = document.getElementById('message');

formulaire.addEventListener("submit", function(event) {
  event.preventDefault();

    if (categorie.value ===""){
        message.textContent = "Veuillez sélectionner une catégorie.";
       categorie.focus();
        return;
    }

       if (localisation.value ===""){
        message.textContent = "Veuillez entrer une localisation.";
        localisation.focus();
        return;
    }

       if (description.value ===""){
        message.textContent = "Veuillez entrer une description.";
       description.focus();
        return;
    }

    const fichier = photo.files[0];

    if (fichier) {
    if (!fichier.type.startsWith("image/")) {
        message.textContent = "Veuillez sélectionner une image valide.";
        photo.focus();
        return;
    }
    if (fichier.size > 5* 1024*1024){
        message.textContent="Image trop volumineuse. Veuillez sélectionner une image de moins de 5 Mo.";
        photo.focus();
        return;
    }
}

  const phrase = "Signalement reçu  à " + localisation.value + ": " + categorie.value + ".";

  message.textContent = phrase;
});
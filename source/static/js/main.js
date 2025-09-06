// Script principal pour la gestion des interactions sur le site

// Fonction pour valider le formulaire avant l'envoi
document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector(".adoption-form");
    if (form) {
        form.addEventListener("submit", (event) => {
            const inputs = form.querySelectorAll("input, textarea");
            let valid = true;

            inputs.forEach((input) => {
                if (!input.validity.valid) {
                    valid = false;
                }
            });

            if (!valid) {
                event.preventDefault();
            }
        });
    }
});

document.addEventListener("DOMContentLoaded", () => {
    const formulaire = document.querySelector(".adoption-form");

    // Récupérer tous les champs
    const champs = {
        nom: formulaire.nom,
        espece: formulaire.espece,
        race: formulaire.race,
        age: formulaire.age,
        courriel: formulaire.courriel,
        adresse: formulaire.adresse,
        ville: formulaire.ville,
        cp: formulaire.cp
    };

    // Messages d'erreur pour chaque champ
    const messagesErreur = {
        nom: "Le nom doit contenir entre 3 et 20 caractères et ne doit pas contenir de virgule.",
        espece: "L'espèce ne doit pas contenir de virgule.",
        age: "L'âge doit être une valeur numérique entre 0 et 30.",
        courriel: "L'adresse courriel doit être valide.",
        adresse: "L'adresse doit être complète et ne doit pas contenir de virgule.",
        ville: "La ville doit être valide.",
        cp: "Le code postal doit respecter le format canadien (ex : H1A 0A1)."
    };

    // Ajouter un div pour afficher les erreurs dynamiques
    for (const champ in champs) {
        const erreurDiv = document.createElement("div");
        erreurDiv.className = "message-erreur";
        erreurDiv.style.color = "red";
        erreurDiv.style.fontSize = "0.9rem";
        erreurDiv.style.marginTop = "5px";
        champs[champ].insertAdjacentElement("afterend", erreurDiv);
    }

    // Fonction pour valider chaque champ
    function validerChamp(nomChamp) {
        const valeur = champs[nomChamp].value.trim();
        const erreurDiv = champs[nomChamp].nextElementSibling;

        switch (nomChamp) {
            case "nom":
                if (valeur.length < 3 || valeur.length > 20 || valeur.includes(",")) {
                    erreurDiv.textContent = messagesErreur.nom;
                    return false;
                }
                break;

            case "espece":
                if (valeur.includes(",")) {
                    erreurDiv.textContent = messagesErreur.espece;
                    return false;
                }
                break;

            case "age":
                const age = parseInt(valeur, 10);
                if (isNaN(age) || age < 0 || age > 30) {
                    erreurDiv.textContent = messagesErreur.age;
                    return false;
                }
                break;

            case "courriel":
                const regexCourriel = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!regexCourriel.test(valeur)) {
                    erreurDiv.textContent = messagesErreur.courriel;
                    return false;
                }
                break;

            case "adresse":
                if (valeur.length < 5 || valeur.includes(",")) {
                    erreurDiv.textContent = messagesErreur.adresse;
                    return false;
                }
                break;

            case "ville":
                if (valeur.length < 2) {
                    erreurDiv.textContent = messagesErreur.ville;
                    return false;
                }
                break;

            case "cp":
                const regexCP = /^[A-Za-z]\d[A-Za-z] \d[A-Za-z]\d$/;
                if (!regexCP.test(valeur)) {
                    erreurDiv.textContent = messagesErreur.cp;
                    return false;
                }
                break;

            default:
                break;
        }

        // Si aucune erreur, efface le message
        erreurDiv.textContent = "";
        return true;
    }

    // Attacher un écouteur à chaque champ pour valider dynamiquement
    for (const nomChamp in champs) {
        champs[nomChamp].addEventListener("input", () => {
            validerChamp(nomChamp);
        });
    }

    // Vérifier toutes les validations avant la soumission
    formulaire.addEventListener("submit", (evenement) => {
        let formulaireValide = true;

        for (const nomChamp in champs) {
            if (!validerChamp(nomChamp)) {
                formulaireValide = false;
            }
        }

        if (!formulaireValide) {
            evenement.preventDefault(); // Empêche la soumission si une validation échoue
        }
    });
});




// Fonction pour afficher un message de confirmation après une action réussie
function showConfirmation(message) {
    const confirmationBox = document.createElement("div");
    confirmationBox.textContent = message;
    confirmationBox.className = "confirmation-box";
    document.body.appendChild(confirmationBox);

    setTimeout(() => {
        confirmationBox.remove();
    }, 3000);
}

// Exemple : Appeler la confirmation après l'ajout d'un animal
if (window.location.href.includes("ajouter")) {
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get("status") === "success") {
        showConfirmation("Animal ajouté avec succès !");
    }
}

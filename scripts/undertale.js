const fightButton = document.getElementsByClassName("fight")[0];
const actButton = document.getElementsByClassName("act")[0];
const itemButton = document.getElementsByClassName("item")[0];
const mercyButton = document.getElementsByClassName("mercy")[0];
const text = document.getElementsByClassName("text")[0];
const choice = document.getElementsByClassName("choice")[0];

fightButton.addEventListener("click", event => {
    text.innerText = "* Les licences coute 7 Millions d'euros aux entreprises.";
});

actButton.addEventListener("click", event => {
    text.innerText = "* Windows est-il vraiment plus sécurisé et facile d'utilisation que Linux ?";

    choice.classList.remove("hidden");
});

itemButton.addEventListener("click", event => {
    text.innerText = "* Linux utilise son pouvoir de l'open source, mais sa communication est inefficace contre celle de Windows...";
});

mercyButton.addEventListener("click", event => {
    text.innerText = "* Continuer à utiliser Windows conduit à des disfonctionnement système plus réguliers à cause de son obsolescence programmée.";
});

function yes() {
    choice.classList.add("hidden");

    text.innerText = "* Non, Linux est beaucoup moins ciblé par les virus et reste aussi simple d'utilisation que Windows grâce à son interface similaire.";
}

function no() {
    choice.classList.add("hidden");

    text.innerText = "* Oui, c'est exact, Linux est bien plus simple d'utilisation et est moins ciblé par les virus.";
}
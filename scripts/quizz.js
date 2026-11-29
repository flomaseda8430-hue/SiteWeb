const queryString = window.location.search;
const urlParams = new URLSearchParams(queryString);
const product = urlParams.get("sport");

if (product != null) {
    const quizContainer = document.getElementsByClassName("quiz-container")[0];
    const sideContainer = document.getElementsByClassName("side-container")[0];
    const websitePreview = document.getElementsByClassName("website-preview")[0];

    quizContainer.classList.add("hidden");
    sideContainer.classList.remove("hidden");
    websitePreview.src = "https://www.decathlon.fr/search?Ntt=" + product;
}

function submitForm() {
    const sportOption = document.getElementsByClassName("sport")[0];
    const urlParams = new URLSearchParams(window.location.search);

    urlParams.set("sport", sportOption.value);
}

// let currentState = 'normal'; // 'normal', 'top-expanded', 'bottom-expanded'

// function expandTop() {
//     const topBox = document.getElementById('topBox');
//     const bottomBox = document.getElementById('bottomBox');
    
//     if (currentState === 'top-expanded') {
//         // Revenir à l'état normal
//         topBox.classList.remove('expanded');
//         bottomBox.classList.remove('hidden');
//         topBox.innerHTML = `
//             <div class="info-content">
//                 <h3>Rectangle du haut</h3>
//                 <p>Cliquez pour agrandir</p>
//             </div>
//         `;
//         currentState = 'normal';
//     } else {
//         // Agrandir le haut
//         topBox.classList.add('expanded');
//         bottomBox.classList.add('hidden');
//         topBox.innerHTML = `
//             <div class="info-content">
//                 <h2>Contenu du rectangle du haut</h2>
//                 <p>Ce rectangle prend maintenant toute la place !</p>
//                 <p>Vous pouvez ajouter tout le contenu que vous voulez ici.</p>
//                 <p><em>Cliquez à nouveau pour réduire</em></p>
//             </div>
//         `;
//         currentState = 'top-expanded';
//     }
// }

// function expandBottom() {
//     const topBox = document.getElementById('topBox');
//     const bottomBox = document.getElementById('bottomBox');
    
//     if (currentState === 'bottom-expanded') {
//         // Revenir à l'état normal
//         bottomBox.classList.remove('expanded');
//         topBox.classList.remove('hidden');
//         bottomBox.innerHTML = `
//             <div class="info-content">
//                 <h3>Rectangle du bas</h3>
//                 <p>Cliquez pour agrandir</p>
//             </div>
//         `;
//         currentState = 'normal';
//     } else {
//         // Agrandir le bas
//         bottomBox.classList.add('expanded');
//         topBox.classList.add('hidden');
//         bottomBox.innerHTML = `
//             <div class="info-content">
//                 <h2>Contenu du rectangle du bas</h2>
//                 <p>Ce rectangle prend maintenant toute la place !</p>
//                 <p>Vous pouvez ajouter tout le contenu que vous voulez ici.</p>
//                 <p><em>Cliquez à nouveau pour réduire</em></p>
//             </div>
//         `;
//         currentState = 'bottom-expanded';
//     }
// }
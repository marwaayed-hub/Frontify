const quizData = [
    {
        question: "Quel est le rôle principal du CSS ?",
        options: [
            { text: "Gérer la base de données", correct: false },
            { text: "Ajouter du style aux pages HTML", correct: true },
            { text: "Créer des fonctions JavaScript", correct: false },
            { text: "Gérer les requêtes HTTP", correct: false }
        ],
        explanation: "Le CSS (Cascading Style Sheets) est utilisé pour styliser les pages web, en définissant la mise en page, les couleurs, les polices, etc."
    },
    {
        question: "Quelle syntaxe est correcte pour changer la couleur du texte en rouge ?",
        options: [
            { text: "color: red;", correct: true },
            { text: "color-text: red;", correct: false },
            { text: "text-color: red;", correct: false },
            { text: "text: color red;", correct: false }
        ],
        explanation: "La syntaxe correcte pour changer la couleur du texte en rouge est 'color: red;'. C'est une déclaration CSS standard."
    },
    {
        question: "Quel symbole est utilisé pour cibler une classe en CSS ?",
        options: [
            { text: "#", correct: false },
            { text: ".", correct: true },
            { text: "@", correct: false },
            { text: "$", correct: false }
        ],
        explanation: "Le symbole '.' est utilisé pour cibler une classe en CSS. Par exemple, .maClasse { color: blue; } cible tous les éléments avec la classe 'maClasse'."
    },
    {
        question: "Quelle propriété permet de centrer un élément horizontalement avec margin ?",
        options: [
            { text: 'margin-left: auto;"', correct: false },
            { text: 'margin: 0 auto;', correct: true },
            { text: 'margin: auto 0;', correct: false },
            { text: 'margin-center: auto;', correct: false }
        ],
        explanation: "Pour centrer un élément horizontalement, on utilise 'margin: 0 auto;'. Cela applique une marge automatique à gauche et à droite."
    },
    {
        question: "Comment appliquer un style à tous les éléments <p> contenus dans une div ?",
        options: [
            { text: "div > p {}", correct: true },
            { text: "div.p {}", correct: false },
            { text: "p div {}", correct: false },
            { text: "div + p {}", correct: false }
        ],
        explanation: "Pour cibler tous les éléments <p> dans une div, on utilise 'div > p {}' qui applique le style uniquement aux <p> enfants directs de la div."
    },
    {
        question: "Quelle propriété est utilisée pour changer la police d’un texte",
        options: [
            { text: "font-weight", correct: false },
            { text: " text-style", correct: false },
            { text: "font-family", correct: true },
            { text: "text-font", correct: false }
        ],
        explanation: "La propriété 'font-family' est utilisée pour définir la police d'un texte. Par exemple, font-family: Arial;."
    },
    {
        question: "Quelle valeur de position permet de fixer un élément même en scrollant ?",
        options: [
            { text: "static", correct: false },
            { text: "fixed", correct: true },
            { text: "relative", correct: false },
            { text: "absolute", correct: false }
        ],
        explanation: "<section> a une valeur sémantique, tandis que <div> est un conteneur générique."
    },
    {
        question: "Quelle propriété permet de créer un effet de transition fluide ?",
        options: [
            { text: "animation-duration", correct: false },
            { text: "transition", correct: true },
            { text: "transform", correct: false },
            { text: "transition-effect", correct: false }
        ],
        explanation: "La propriété 'transition' permet de créer des transitions fluides entre les états d'un élément. Par exemple, transition: all 0.3s ease;."
    },
    {
        question: "Quel sélecteur permet de cibler le 3e élément d’une liste  ?",
        options: [
            { text: "li:third-child", correct: false },
            { text: "li:nth(3)", correct: false },
            { text: "li:nth-child(3)", correct: true },
            { text: "li:3", correct: false }
        ],
        explanation: "Sans DOCTYPE, le navigateur peut basculer en mode de compatibilité."
    },
    {
        question: "Quelle règle permet d’utiliser un design adaptatif à la taille de l’écran?",
        options: [
            { text: "@media", correct: true },
            { text: "@responsive", correct: false },
            { text: "@screen-size", correct: false },
            { text: "@viewport", correct: false }
        ],
        explanation: "La règle '@media' permet d'appliquer des styles spécifiques en fonction de la taille de l'écran. Par exemple, @media (max-width: 600px) { ... }."
    }
    
];
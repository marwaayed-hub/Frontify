const quizData = [
    {
        question: "Quelle est la balise correcte pour insérer un lien ?",
        options: [
            { text: "<link>", correct: false },
            { text: "<a>", correct: true },
            { text: "<href>", correct: false },
            { text: "<url>", correct: false }
        ],
        explanation: "La balise <a> est utilisée pour créer des liens hypertextes."
    },
    {
        question: "Quelle balise est utilisée pour afficher une image ?",
        options: [
            { text: "<img>", correct: true },
            { text: "<image>", correct: false },
            { text: "<pic>", correct: false },
            { text: "<src>", correct: false }
        ],
        explanation: "La balise <img> est la balise standard pour insérer des images."
    },
    {
        question: "Quelle est la balise utilisée pour créer un paragraphe ?",
        options: [
            { text: "<div>", correct: false },
            { text: "<p>", correct: true },
            { text: "<text>", correct: false },
            { text: "<h1>", correct: false }
        ],
        explanation: "La balise <p> est utilisée pour définir un paragraphe."
    },
    {
        question: "Quelle est l'attribut pour ouvrir un lien dans un nouvel onglet ?",
        options: [
            { text: 'href="_blank"', correct: false },
            { text: 'target="_blank"', correct: true },
            { text: 'window="new"', correct: false },
            { text: 'link="new_tab"', correct: false }
        ],
        explanation: "L'attribut target=\"_blank\" ouvre le lien dans un nouvel onglet."
    },
    {
        question: "Quelle balise permet de créer une liste à puces ?",
        options: [
            { text: "<ul>", correct: true },
            { text: "<ol>", correct: false },
            { text: "<li>", correct: false },
            { text: "<list>", correct: false }
        ],
        explanation: "La balise <ul> crée une liste non ordonnée (à puces)."
    },
    {
        question: "Que signifie HTML ?",
        options: [
            { text: "HighText Machine Language", correct: false },
            { text: "HyperText Markdown Language", correct: false },
            { text: "HyperText Markup Language", correct: true },
            { text: "None of the above", correct: false }
        ],
        explanation: "HTML signifie HyperText Markup Language."
    },
    {
        question: "Quelle est la différence entre <section> et <div> ?",
        options: [
            { text: "<section> est pour le style, <div> pour le contenu", correct: false },
            { text: "<section> donne une structure sémantique, <div> est générique", correct: true },
            { text: "Aucune différence", correct: false },
            { text: "<div> est obsolète", correct: false }
        ],
        explanation: "<section> a une valeur sémantique, tandis que <div> est un conteneur générique."
    },
    {
        question: "Que fait l'attribut autocomplete dans un formulaire HTML ?",
        options: [
            { text: "Corrige les erreurs", correct: false },
            { text: "Active la complétion automatique par le navigateur", correct: true },
            { text: "Remplit tous les champs automatiquement", correct: false },
            { text: "Met à jour la base de données", correct: false }
        ],
        explanation: "autocomplete permet au navigateur de suggérer des valeurs basées sur l'historique."
    },
    {
        question: "Que se passe-t-il si on omet le <!DOCTYPE html> ?",
        options: [
            { text: "Rien, tout fonctionne pareil", correct: false },
            { text: "Le navigateur active le mode strict", correct: false },
            { text: 'Le navigateur peut activer le "mode de compatibilité"', correct: true },
            { text: "Le site plante", correct: false }
        ],
        explanation: "Sans DOCTYPE, le navigateur peut basculer en mode de compatibilité."
    },
    {
        question: "Quelle balise HTML5 est utilisée pour intégrer une vidéo ?",
        options: [
            { text: "<video>", correct: true },
            { text: "<media>", correct: false },
            { text: "<movie>", correct: false },
            { text: "<player>", correct: false }
        ],
        explanation: "La balise <video> est l'élément standard HTML5 pour intégrer des vidéos."
    }
];
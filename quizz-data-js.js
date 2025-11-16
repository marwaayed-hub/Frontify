const quizData = [
    {
        question: "Quel mot-clé est utilisé pour déclarer une variable en JavaScript ?",
        options: [
            { text: "int", correct: false },
            { text: "var", correct: true },
            { text: "define", correct: false },
            { text: "let", correct: false }
        ],
        explanation: "Le mot-clé 'var' est utilisé pour déclarer une variable en JavaScript. Cependant, 'let' et 'const' sont également utilisés dans les versions modernes de JavaScript."
    },
    {
        question: "Que retourne l’instruction typeof 42 ?",
        options: [
            { text: "number", correct: true },
            { text: "string", correct: false },
            { text: "undefined", correct: false },
            { text: "object", correct: false }
        ],
        explanation: "L'instruction 'typeof 42' retourne 'number' car 42 est un nombre."
    },
    {
        question: "Quelle syntaxe est correcte pour afficher un message dans la console ?",
        options: [
            { text: "console.log('Hello')" , correct: true },
            { text: "log.console('Hello')", correct: false },
            { text: " print('Hello')", correct: false },
            { text: "echo('Hello')", correct: false }
        ],
        explanation: "La syntaxe correcte pour afficher un message dans la console est 'console.log('Hello')'. C'est une méthode standard en JavaScript."
    },
    {
        question: "Que signifie === en JavaScript ?",
        options: [
            { text: " Égalité en valeur uniquement", correct: false },
            { text: "Égalité en valeur et en type", correct: true },
            { text: "Une comparaison entre chaînes", correct: false },
            { text: "Une opération mathématique", correct: false }
        ],
        explanation: "L'opérateur '===' vérifie l'égalité en valeur et en type. Par exemple, 5 === '5' retourne false car les types sont différents."
    },
    {
        question: "Quel est le résultat de 3 + '2'?",
        options: [
            { text: '5', correct: false },
            { text: '32', correct: true },
            { text: 'NaN', correct: false },
            { text: 'undefined', correct: false }
        ],
        explanation: "En JavaScript, l'opérateur '+' effectue la concaténation de chaînes si l'un des opérandes est une chaîne. Donc, 3 + '2' retourne '32'."
    },
    {
        question: "Quelle méthode convertit une chaîne '123' en nombre ?",
        options: [
            { text: "parseInt('123')", correct: true },
            { text: "toNumber('123')", correct: false },
            { text: "number('123')", correct: false },
            { text: "convert('123')", correct: false }
        ],
        explanation: "La méthode 'parseInt('123')' convertit la chaîne '123' en nombre entier. Il existe aussi 'parseFloat' pour les nombres à virgule."
    },
    {
        question: "Qu’est-ce qu’un tableau en JavaScript ?",
        options: [
            { text: "Un objet qui contient des paires clé-valeur", correct: false },
            { text: "Une fonction qui retourne des valeurs", correct: false },
            { text: "Une structure linéaire avec des éléments indexés", correct: true },
            { text: "Un type de variable", correct: false }
        ],
        explanation: "Un tableau est une structure de données qui stocke des éléments indexés, permettant d'accéder à chaque élément par son index."
    },
    {
        question: "Que fait la méthode map() sur un tableau ?",
        options: [
            { text: "Trie les éléments", correct: false },
            { text: "Crée un nouveau tableau à partir du retour d’une fonction", correct: true },
            { text: " Modifie directement le tableau", correct: false },
            { text: "Supprime les éléments", correct: false }
        ],
        explanation: "La méthode map() crée un nouveau tableau contenant les résultats de l'application d'une fonction à chaque élément du tableau d'origine."
    },
    {
        question: "Quel est le résultat de : [1,2,3].filter(x => x > 1)?",
        options: [
            { text: "[1]", correct: false },
            { text: "[2, 3]", correct: true },
            { text: "[1, 2, 3]", correct: false },
            { text: "undefined", correct: false }
        ],
        explanation: "La méthode filter() crée un nouveau tableau contenant tous les éléments qui passent le test de la fonction fournie. Ici, seuls 2 et 3 sont supérieurs à 1."
    },
    {
        question: "Quelle est la différence entre let, var, et const?",
        options: [
            { text: "var est bloqué dans un bloc {}", correct: false },
            { text: "const permet de changer la valeur", correct: false },
            { text: "let et const sont plus modernes que var", correct: true },
            { text: "var est plus sécurisé que let", correct: false }
        ],
        explanation: "let et const sont des déclarations modernes de variables. let a une portée de bloc, tandis que var a une portée de fonction. const est utilisé pour les constantes."
    },
    
];
document.addEventListener('DOMContentLoaded', () => {
    let currentQuestion = 0;
    let score = 0;
    let lives = 3;
    let startTime = Date.now();
    
    const questionText = document.getElementById('question-text');
    const optionsContainer = document.querySelector('.options-container');
    const progressFill = document.querySelector('.progress-fill');
    const feedbackContainer = document.querySelector('.feedback-container');
    const resultsContainer = document.querySelector('.results-container');
    const livesDisplay = document.getElementById('lives');
    const scoreDisplay = document.getElementById('score');
    const progressDisplay = document.getElementById('progress');

    function updateProgress() {
        const progress = ((currentQuestion) / quizData.length) * 100;
        progressFill.style.width = `${progress}%`;
        progressDisplay.textContent = `${currentQuestion}/${quizData.length}`;
    }

    function showQuestion() {
        const question = quizData[currentQuestion];
        questionText.textContent = question.question;
        optionsContainer.innerHTML = '';

        question.options.forEach((option, index) => {
            const button = document.createElement('button');
            button.className = 'option';
            button.textContent = option.text;
            button.addEventListener('click', () => checkAnswer(option.correct));
            optionsContainer.appendChild(button);
        });

        updateProgress();
    }

    function showFeedback(correct) {
        feedbackContainer.classList.remove('hidden');
        const feedbackContent = feedbackContainer.querySelector('.feedback-content');
        const feedbackIcon = feedbackContainer.querySelector('.feedback-icon');
        const feedbackText = feedbackContainer.querySelector('.feedback-text');

        if (correct) {
            feedbackIcon.textContent = '✨';
            feedbackText.textContent = 'Excellent!';
            feedbackContent.style.backgroundColor = '#4CAF50';
        } else {
            feedbackIcon.textContent = '💫';
            feedbackText.textContent = 'Pas tout à fait...';
            feedbackContent.style.backgroundColor = '#f44336';
        }

        const nextButton = feedbackContainer.querySelector('.next-button');
        nextButton.addEventListener('click', () => {
            feedbackContainer.classList.add('hidden');
            nextQuestion();
        });
    }

    function checkAnswer(correct) {
        const options = document.querySelectorAll('.option');
        options.forEach(option => option.style.pointerEvents = 'none');

        if (correct) {
            score += 10;
            scoreDisplay.textContent = score;
            showFeedback(true);
        } else {
            lives--;
            livesDisplay.textContent = lives;
            showFeedback(false);

            if (lives <= 0) {
                showResults();
                return;
            }
        }
    }

    function nextQuestion() {
        currentQuestion++;
        if (currentQuestion >= quizData.length) {
            showResults();
        } else {
            showQuestion();
        }
    }

    function showResults() {
        const quizContainer = document.querySelector('.quiz-container');
        quizContainer.classList.add('hidden');
        resultsContainer.classList.remove('hidden');

        const finalScore = resultsContainer.querySelector('.final-score');
        finalScore.textContent = score;

        const accuracy = (score / (quizData.length * 10)) * 100;
        const timeSpent = Math.floor((Date.now() - startTime) / 1000);

        const accuracyValue = resultsContainer.querySelector('.achievement:nth-child(1) .achievement-value');
        const speedValue = resultsContainer.querySelector('.achievement:nth-child(2) .achievement-value');

        accuracyValue.textContent = `${Math.round(accuracy)}%`;
        speedValue.textContent = `${timeSpent}s`;

        const restartButton = resultsContainer.querySelector('.restart-button');
        restartButton.addEventListener('click', restartQuiz);
    }

    function restartQuiz() {
        currentQuestion = 0;
        score = 0;
        lives = 3;
        startTime = Date.now();

        scoreDisplay.textContent = score;
        livesDisplay.textContent = lives;

        const quizContainer = document.querySelector('.quiz-container');
        quizContainer.classList.remove('hidden');
        resultsContainer.classList.add('hidden');

        showQuestion();
    }

    // Initialize quiz
    showQuestion();

    // Add background animation
    const codingBackground = document.querySelector('.coding-background');
    
    function createCodeParticle() {
        const particle = document.createElement('div');
        particle.className = 'code-particle';
        particle.style.left = Math.random() * 100 + 'vw';
        particle.style.animationDuration = (Math.random() * 2 + 3) + 's';
        particle.style.opacity = Math.random() * 0.5 + 0.1;
        codingBackground.appendChild(particle);

        particle.addEventListener('animationend', () => {
            particle.remove();
        });
    }

    setInterval(createCodeParticle, 2000);
});
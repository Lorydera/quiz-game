

class QuizApp {
    constructor() {
        this.questions = [
            {
                question: "What planet is known as the 'red planet'?",
                options: ["Mars", "Earth", "Venus", "Mercury"],
                correct: 0
            },
            {
                question: "Which country is known as the Land of the Rising Sun?",
                options: ["China", "Japan", "Nigeria", "korea"],
                correct: 1
            },
            {
                question: "A farmer has 17 goats. All but 8 run away. How many are left?",
                options: ["17", "7", "8", "25"],
                correct: 2
            },
            {
                question: "Which organ in the human body uses the most energy?",
                options: ["Heart", "Legs", "Brain", "kidney"],
                correct: 2
            },
            {
                question: "Which country is home to the Great Pyramid of Giza?",
                options: ["Italy", "Canada", "Egypt", "Scotland"],
                correct: 2
            },
            {
                question: "What is the tallest mountain in the world?",
                options: ["Mount Everest", "Mount kilimanjaro", "Mount Blanc", "Table Mountain"],
                correct: 0
            },
            {
                question: "How many bones does an adult human body have?",
                options: [
                    "209",
                    "206",
                    "290",
                    "260"
                ],
                correct: 1
            },
            {
                question: "Which keyword is used to create a constant in JavaScript?",
                options: ["constant", "const", "final", "static"],
                correct: 1
            },
            {
                question: "Which weighs more: 1 kilogram of steel or 1 kilogram of cotton?",
                options: [
                    "The steel",
                    "The cotton",
                    "They weigh the same",
                    "They weigh 2kilograms"
                ],
                correct: 2
            },
            {
                question: "Which language has the most native speakers in the world?",
                options: ["French", "English", "Spanish", "Mandarin Chinese"],
                correct: 3
            }
        ];

        this.currentQuestion = 0;
        this.score = 0;
        this.userAnswers = [];
        this.selectedAnswer = null;

        this.initializeElements();
        this.bindEvents();
        this.showScreen('start-screen');
    }

    initializeElements() {
        // Screen elements
        this.startScreen = document.getElementById('start-screen');
        this.quizScreen = document.getElementById('quiz-screen');
        this.resultsScreen = document.getElementById('results-screen');
        this.reviewScreen = document.getElementById('review-screen');

        // Button elements
        this.startBtn = document.getElementById('start-btn');
        this.nextBtn = document.getElementById('next-btn');
        this.restartBtn = document.getElementById('restart-btn');
        this.reviewBtn = document.getElementById('review-btn');
        this.backToResultsBtn = document.getElementById('back-to-results');

        // Quiz elements
        this.questionCounter = document.getElementById('question-counter');
        this.scoreDisplay = document.getElementById('score');
        this.progressBar = document.getElementById('progress');
        this.questionText = document.getElementById('question-text');
        this.answerOptions = document.getElementById('answer-options');

        // Results elements
        this.finalScore = document.getElementById('final-score');
        this.scoreMessage = document.getElementById('score-message');
        this.correctCount = document.getElementById('correct-count');
        this.wrongCount = document.getElementById('wrong-count');
        this.accuracy = document.getElementById('accuracy');
        this.reviewContent = document.getElementById('review-content');
    }

    bindEvents() {
        this.startBtn.addEventListener('click', () => this.startQuiz());
        this.nextBtn.addEventListener('click', () => this.nextQuestion());
        this.restartBtn.addEventListener('click', () => this.restartQuiz());
        this.reviewBtn.addEventListener('click', () => this.showReview());
        this.backToResultsBtn.addEventListener('click', () => this.showScreen('results-screen'));
    }

    showScreen(screenId) {
        // Hide all screens
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });

        // Show target screen
        document.getElementById(screenId).classList.add('active');
    }

    startQuiz() {
        this.currentQuestion = 0;
        this.score = 0;
        this.userAnswers = [];
        this.selectedAnswer = null;

        this.showScreen('quiz-screen');
        this.displayQuestion();
        this.updateProgress();
        this.updateScore();
    }

    displayQuestion() {
        const question = this.questions[this.currentQuestion];
        
        // Update question counter
        this.questionCounter.textContent = `Question ${this.currentQuestion + 1} of ${this.questions.length}`;
        
        // Display question text
        this.questionText.textContent = question.question;
        
        // Clear previous options
        this.answerOptions.innerHTML = '';
        
        // Create answer options
        question.options.forEach((option, index) => {
            const optionElement = document.createElement('div');
            optionElement.className = 'answer-option';
            optionElement.textContent = option;
            optionElement.dataset.index = index;
            
            optionElement.addEventListener('click', () => this.selectAnswer(index, optionElement));
            
            this.answerOptions.appendChild(optionElement);
        });

        // Reset next button
        this.nextBtn.disabled = true;
        this.selectedAnswer = null;
    }

    selectAnswer(answerIndex, optionElement) {
        // Remove previous selection
        document.querySelectorAll('.answer-option').forEach(option => {
            option.classList.remove('selected');
        });

        // Mark current selection
        optionElement.classList.add('selected');
        this.selectedAnswer = answerIndex;

        // Enable next button
        this.nextBtn.disabled = false;
    }

    nextQuestion() {
        if (this.selectedAnswer === null) return;

        // Store user's answer
        const question = this.questions[this.currentQuestion];
        const isCorrect = this.selectedAnswer === question.correct;
        
        this.userAnswers.push({
            questionIndex: this.currentQuestion,
            userAnswer: this.selectedAnswer,
            correctAnswer: question.correct,
            isCorrect: isCorrect
        });

        // Update score
        if (isCorrect) {
            this.score++;
        }

        // Show correct/incorrect feedback
        this.showAnswerFeedback();

        // Move to next question or show results
        setTimeout(() => {
            this.currentQuestion++;
            
            if (this.currentQuestion < this.questions.length) {
                this.displayQuestion();
                this.updateProgress();
                this.updateScore();
            } else {
                this.showResults();
            }
        }, 1500);
    }

    showAnswerFeedback() {
        const question = this.questions[this.currentQuestion];
        const options = document.querySelectorAll('.answer-option');
        
        options.forEach((option, index) => {
            option.classList.add('disabled');
            
            if (index === question.correct) {
                option.classList.add('correct');
            } else if (index === this.selectedAnswer && index !== question.correct) {
                option.classList.add('incorrect');
            }
        });

        this.nextBtn.disabled = true;
    }

    updateProgress() {
        const progress = ((this.currentQuestion + 1) / this.questions.length) * 100;
        this.progressBar.style.width = `${progress}%`;
    }

    updateScore() {
        this.scoreDisplay.textContent = `Score: ${this.score}`;
    }

    showResults() {
        this.showScreen('results-screen');
        
        // Display final score
        this.finalScore.textContent = this.score;
        
        // Calculate statistics
        const correctAnswers = this.score;
        const wrongAnswers = this.questions.length - this.score;
        const accuracyPercent = Math.round((this.score / this.questions.length) * 100);
        
        // Update statistics
        this.correctCount.textContent = correctAnswers;
        this.wrongCount.textContent = wrongAnswers;
        this.accuracy.textContent = `${accuracyPercent}%`;
        
        // Show score message
        this.displayScoreMessage(accuracyPercent);
    }

    displayScoreMessage(accuracy) {
        let message = '';
        let messageClass = '';
        
        if (accuracy >= 90) {
            message = '👑 Quiz Royalty! You got every single question right—bow down to the champion!';
            messageClass = 'excellent';
        } else if (accuracy >= 70) {
            message = '🏆 Genius alert! Your brain deserves a gold medal.';
            messageClass = 'good';
        } else if (accuracy >= 50) {
            message = '👏 Nice effort! You’re smarter than you think—keep going!';
            messageClass = 'average';
        } else {
            message = '🤔 Oops! Looks like your brain took a coffee break. Try again!';
            messageClass = 'poor';
        }
        
        this.scoreMessage.textContent = message;
        this.scoreMessage.className = `score-message ${messageClass}`;
    }

    showReview() {
        this.showScreen('review-screen');
        this.generateReviewContent();
    }

    generateReviewContent() {
        this.reviewContent.innerHTML = '';
        
        this.userAnswers.forEach((answer, index) => {
            const question = this.questions[answer.questionIndex];
            
            const reviewItem = document.createElement('div');
            reviewItem.className = 'review-item';
            
            const questionElement = document.createElement('div');
            questionElement.className = 'review-question';
            questionElement.textContent = `${index + 1}. ${question.question}`;
            
            const answersElement = document.createElement('div');
            answersElement.className = 'review-answers';
            
            // User's answer
            const userAnswerElement = document.createElement('div');
            userAnswerElement.className = `review-answer user-answer ${answer.isCorrect ? '' : 'user-wrong'}`;
            userAnswerElement.innerHTML = `<strong>Your answer:</strong> ${question.options[answer.userAnswer]}`;
            
            // Correct answer (if different from user's answer)
            const correctAnswerElement = document.createElement('div');
            correctAnswerElement.className = 'review-answer correct-answer';
            correctAnswerElement.innerHTML = `<strong>Correct answer:</strong> ${question.options[answer.correctAnswer]}`;
            
            // Status
            const statusElement = document.createElement('div');
            statusElement.className = `review-status ${answer.isCorrect ? 'correct' : 'incorrect'}`;
            statusElement.textContent = answer.isCorrect ? '✓ Correct' : '✗ Incorrect';
            
            answersElement.appendChild(userAnswerElement);
            if (!answer.isCorrect) {
                answersElement.appendChild(correctAnswerElement);
            }
            
            reviewItem.appendChild(questionElement);
            reviewItem.appendChild(answersElement);
            reviewItem.appendChild(statusElement);
            
            this.reviewContent.appendChild(reviewItem);
        });
    }

    restartQuiz() {
        this.currentQuestion = 0;
        this.score = 0;
        this.userAnswers = [];
        this.selectedAnswer = null;
        
        this.showScreen('start-screen');
        this.updateScore();
        this.progressBar.style.width = '0%';
    }
}

// Initialize the quiz when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new QuizApp();
});

// Add some utility functions for enhanced user experience
document.addEventListener('keydown', (e) => {
    // Allow Enter key to proceed in quiz
    if (e.key === 'Enter') {
        const activeScreen = document.querySelector('.screen.active');
        
        if (activeScreen.id === 'start-screen') {
            document.getElementById('start-btn').click();
        } else if (activeScreen.id === 'quiz-screen' && !document.getElementById('next-btn').disabled) {
            document.getElementById('next-btn').click();
        }
    }
    
    // Allow number keys (1-4) to select answers
    if (activeScreen && activeScreen.id === 'quiz-screen') {
        const num = parseInt(e.key);
        if (num >= 1 && num <= 4) {
            const options = document.querySelectorAll('.answer-option');
            if (options[num - 1] && !options[num - 1].classList.contains('disabled')) {
                options[num - 1].click();
            }
        }
    }
});

// Add visual feedback for better user experience
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('btn')) {
        e.target.style.transform = 'scale(0.95)';
        setTimeout(() => {
            e.target.style.transform = '';
        }, 150);
    }
});
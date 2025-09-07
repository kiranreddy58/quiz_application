// Quiz Application JavaScript
class QuizApp {
    constructor() {
        this.questions = {};
        this.currentQuiz = [];
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.selectedCategory = '';
        this.userAnswers = [];
        this.totalQuestions = 10;
        
        this.initializeQuestions();
        this.initializeEventListeners();
        this.showScreen('welcome-screen');
    }

    initializeQuestions() {
        this.questions = {
            general: [
                {
                    question: "What is the capital of France?",
                    options: ["London", "Berlin", "Paris", "Madrid"],
                    correct: 2,
                    explanation: "Paris is the capital and most populous city of France."
                },
                {
                    question: "Which planet is known as the Red Planet?",
                    options: ["Venus", "Mars", "Jupiter", "Saturn"],
                    correct: 1,
                    explanation: "Mars is called the Red Planet due to its reddish appearance from iron oxide on its surface."
                },
                {
                    question: "What is the largest mammal in the world?",
                    options: ["African Elephant", "Blue Whale", "Giraffe", "Polar Bear"],
                    correct: 1,
                    explanation: "The Blue Whale is the largest animal ever known to have lived on Earth."
                },
                {
                    question: "In which year did World War II end?",
                    options: ["1944", "1945", "1946", "1947"],
                    correct: 1,
                    explanation: "World War II ended in 1945 with the surrender of Japan in September."
                },
                {
                    question: "What is the smallest country in the world?",
                    options: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"],
                    correct: 1,
                    explanation: "Vatican City is the smallest sovereign state in the world by both area and population."
                },
                {
                    question: "Which element has the chemical symbol 'O'?",
                    options: ["Gold", "Silver", "Oxygen", "Iron"],
                    correct: 2,
                    explanation: "Oxygen has the chemical symbol 'O' and is essential for life on Earth."
                },
                {
                    question: "What is the longest river in the world?",
                    options: ["Amazon River", "Nile River", "Mississippi River", "Yangtze River"],
                    correct: 1,
                    explanation: "The Nile River is traditionally considered the longest river in the world at about 6,650 km."
                },
                {
                    question: "Who painted the Mona Lisa?",
                    options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Michelangelo"],
                    correct: 2,
                    explanation: "Leonardo da Vinci painted the Mona Lisa between 1503 and 1519."
                },
                {
                    question: "What is the hardest natural substance on Earth?",
                    options: ["Gold", "Iron", "Diamond", "Platinum"],
                    correct: 2,
                    explanation: "Diamond is the hardest natural substance known, rating 10 on the Mohs scale."
                },
                {
                    question: "Which ocean is the largest?",
                    options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
                    correct: 3,
                    explanation: "The Pacific Ocean is the largest and deepest ocean on Earth."
                },
                {
                    question: "What is the currency of Japan?",
                    options: ["Yuan", "Won", "Yen", "Rupee"],
                    correct: 2,
                    explanation: "The Yen is the official currency of Japan."
                },
                {
                    question: "How many continents are there?",
                    options: ["5", "6", "7", "8"],
                    correct: 2,
                    explanation: "There are 7 continents: Asia, Africa, North America, South America, Antarctica, Europe, and Australia."
                }
            ],
            science: [
                {
                    question: "What is the speed of light in vacuum?",
                    options: ["299,792,458 m/s", "300,000,000 m/s", "299,000,000 m/s", "301,000,000 m/s"],
                    correct: 0,
                    explanation: "The speed of light in vacuum is exactly 299,792,458 meters per second."
                },
                {
                    question: "What is the chemical formula for water?",
                    options: ["H2O", "CO2", "NaCl", "CH4"],
                    correct: 0,
                    explanation: "Water has the chemical formula H2O, consisting of two hydrogen atoms and one oxygen atom."
                },
                {
                    question: "Which gas makes up about 78% of Earth's atmosphere?",
                    options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Argon"],
                    correct: 2,
                    explanation: "Nitrogen makes up approximately 78% of Earth's atmosphere."
                },
                {
                    question: "What is the powerhouse of the cell?",
                    options: ["Nucleus", "Mitochondria", "Ribosome", "Endoplasmic Reticulum"],
                    correct: 1,
                    explanation: "Mitochondria are known as the powerhouse of the cell because they produce ATP energy."
                },
                {
                    question: "What is the atomic number of carbon?",
                    options: ["4", "6", "8", "12"],
                    correct: 1,
                    explanation: "Carbon has an atomic number of 6, meaning it has 6 protons in its nucleus."
                },
                {
                    question: "Which planet has the most moons?",
                    options: ["Jupiter", "Saturn", "Uranus", "Neptune"],
                    correct: 1,
                    explanation: "Saturn has the most confirmed moons with over 80 natural satellites."
                },
                {
                    question: "What is the study of earthquakes called?",
                    options: ["Geology", "Seismology", "Meteorology", "Volcanology"],
                    correct: 1,
                    explanation: "Seismology is the scientific study of earthquakes and seismic waves."
                },
                {
                    question: "Which blood type is known as the universal donor?",
                    options: ["A", "B", "AB", "O"],
                    correct: 3,
                    explanation: "Type O negative blood is considered the universal donor type."
                },
                {
                    question: "What is the most abundant element in the universe?",
                    options: ["Helium", "Hydrogen", "Oxygen", "Carbon"],
                    correct: 1,
                    explanation: "Hydrogen is the most abundant element in the universe, making up about 75% of normal matter."
                },
                {
                    question: "At what temperature does water boil at sea level?",
                    options: ["90°C", "95°C", "100°C", "105°C"],
                    correct: 2,
                    explanation: "Water boils at 100°C (212°F) at sea level under standard atmospheric pressure."
                },
                {
                    question: "What is the largest organ in the human body?",
                    options: ["Liver", "Brain", "Lungs", "Skin"],
                    correct: 3,
                    explanation: "The skin is the largest organ in the human body by surface area."
                },
                {
                    question: "Which scientist developed the theory of relativity?",
                    options: ["Isaac Newton", "Albert Einstein", "Galileo Galilei", "Stephen Hawking"],
                    correct: 1,
                    explanation: "Albert Einstein developed both the special and general theories of relativity."
                }
            ],
            history: [
                {
                    question: "In which year did the Berlin Wall fall?",
                    options: ["1987", "1988", "1989", "1990"],
                    correct: 2,
                    explanation: "The Berlin Wall fell on November 9, 1989, marking the beginning of German reunification."
                },
                {
                    question: "Who was the first person to walk on the moon?",
                    options: ["Buzz Aldrin", "Neil Armstrong", "John Glenn", "Alan Shepard"],
                    correct: 1,
                    explanation: "Neil Armstrong was the first person to walk on the moon on July 20, 1969."
                },
                {
                    question: "Which ancient wonder of the world was located in Alexandria?",
                    options: ["Hanging Gardens", "Colossus of Rhodes", "Lighthouse of Alexandria", "Temple of Artemis"],
                    correct: 2,
                    explanation: "The Lighthouse of Alexandria was one of the Seven Wonders of the Ancient World."
                },
                {
                    question: "Who was the first President of the United States?",
                    options: ["Thomas Jefferson", "John Adams", "George Washington", "Benjamin Franklin"],
                    correct: 2,
                    explanation: "George Washington was the first President of the United States, serving from 1789 to 1797."
                },
                {
                    question: "In which year did the Titanic sink?",
                    options: ["1910", "1911", "1912", "1913"],
                    correct: 2,
                    explanation: "The RMS Titanic sank on April 15, 1912, during its maiden voyage."
                },
                {
                    question: "Which empire was ruled by Julius Caesar?",
                    options: ["Greek Empire", "Roman Empire", "Persian Empire", "Egyptian Empire"],
                    correct: 1,
                    explanation: "Julius Caesar was a Roman general and statesman who played a critical role in the Roman Empire."
                },
                {
                    question: "What year did World War I begin?",
                    options: ["1912", "1913", "1914", "1915"],
                    correct: 2,
                    explanation: "World War I began in 1914 following the assassination of Archduke Franz Ferdinand."
                },
                {
                    question: "Who wrote the Declaration of Independence?",
                    options: ["George Washington", "Benjamin Franklin", "John Adams", "Thomas Jefferson"],
                    correct: 3,
                    explanation: "Thomas Jefferson was the primary author of the Declaration of Independence."
                },
                {
                    question: "Which civilization built Machu Picchu?",
                    options: ["Aztec", "Maya", "Inca", "Olmec"],
                    correct: 2,
                    explanation: "Machu Picchu was built by the Inca civilization in the 15th century."
                },
                {
                    question: "In which year did the American Civil War end?",
                    options: ["1863", "1864", "1865", "1866"],
                    correct: 2,
                    explanation: "The American Civil War ended in 1865 with the surrender of Confederate forces."
                },
                {
                    question: "Who was known as the 'Iron Lady'?",
                    options: ["Queen Elizabeth II", "Margaret Thatcher", "Indira Gandhi", "Golda Meir"],
                    correct: 1,
                    explanation: "Margaret Thatcher, the British Prime Minister, was known as the 'Iron Lady'."
                },
                {
                    question: "Which country gifted the Statue of Liberty to the United States?",
                    options: ["England", "Spain", "France", "Italy"],
                    correct: 2,
                    explanation: "France gifted the Statue of Liberty to the United States in 1886."
                }
            ],
            sports: [
                {
                    question: "How many players are on a basketball team on the court at one time?",
                    options: ["4", "5", "6", "7"],
                    correct: 1,
                    explanation: "Each basketball team has 5 players on the court at one time."
                },
                {
                    question: "In which sport would you perform a slam dunk?",
                    options: ["Volleyball", "Tennis", "Basketball", "Baseball"],
                    correct: 2,
                    explanation: "A slam dunk is a basketball shot where the player jumps and scores by putting the ball directly through the hoop."
                },
                {
                    question: "How often are the Summer Olympic Games held?",
                    options: ["Every 2 years", "Every 3 years", "Every 4 years", "Every 5 years"],
                    correct: 2,
                    explanation: "The Summer Olympic Games are held every 4 years."
                },
                {
                    question: "What is the maximum score possible in ten-pin bowling?",
                    options: ["200", "250", "300", "350"],
                    correct: 2,
                    explanation: "The maximum score in ten-pin bowling is 300, achieved by bowling 12 strikes in a row."
                },
                {
                    question: "In soccer, how many players are on each team on the field?",
                    options: ["9", "10", "11", "12"],
                    correct: 2,
                    explanation: "Each soccer team has 11 players on the field at one time, including the goalkeeper."
                },
                {
                    question: "Which country has won the most FIFA World Cups?",
                    options: ["Germany", "Argentina", "Brazil", "Italy"],
                    correct: 2,
                    explanation: "Brazil has won the FIFA World Cup 5 times, more than any other country."
                },
                {
                    question: "What is the length of a marathon race?",
                    options: ["24.2 miles", "25.2 miles", "26.2 miles", "27.2 miles"],
                    correct: 2,
                    explanation: "A marathon race is 26.2 miles (42.195 kilometers) long."
                },
                {
                    question: "In tennis, what is it called when the score is 40-40?",
                    options: ["Match point", "Set point", "Deuce", "Advantage"],
                    correct: 2,
                    explanation: "When the score is 40-40 in tennis, it's called 'deuce'."
                },
                {
                    question: "Which sport is known as 'America's Pastime'?",
                    options: ["Football", "Basketball", "Baseball", "Hockey"],
                    correct: 2,
                    explanation: "Baseball is traditionally known as 'America's Pastime'."
                },
                {
                    question: "How many holes are played in a standard round of golf?",
                    options: ["16", "17", "18", "19"],
                    correct: 2,
                    explanation: "A standard round of golf consists of 18 holes."
                },
                {
                    question: "In which sport would you find a pommel horse?",
                    options: ["Track and Field", "Gymnastics", "Wrestling", "Swimming"],
                    correct: 1,
                    explanation: "The pommel horse is an apparatus used in men's artistic gymnastics."
                },
                {
                    question: "What is the highest possible hand in poker?",
                    options: ["Four of a kind", "Full house", "Straight flush", "Royal flush"],
                    correct: 3,
                    explanation: "A royal flush (10, J, Q, K, A of the same suit) is the highest possible hand in poker."
                }
            ]
        };
    }

    initializeEventListeners() {
        // Category selection
        document.querySelectorAll('.category-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('selected'));
                e.target.classList.add('selected');
                this.selectedCategory = e.target.dataset.category;
                document.getElementById('start-quiz').disabled = false;
            });
        });

        // Start quiz
        document.getElementById('start-quiz').addEventListener('click', () => {
            this.startQuiz();
        });

        // Next question
        document.getElementById('next-question').addEventListener('click', () => {
            this.nextQuestion();
        });

        // Restart quiz
        document.getElementById('restart-quiz').addEventListener('click', () => {
            this.resetQuiz();
        });

        // Review answers
        document.getElementById('review-answers').addEventListener('click', () => {
            this.showReview();
        });

        // Back to results
        document.getElementById('back-to-results').addEventListener('click', () => {
            this.showScreen('results-screen');
        });
    }

    startQuiz() {
        this.currentQuiz = this.getRandomQuestions(this.selectedCategory, this.totalQuestions);
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.userAnswers = [];
        
        this.showScreen('quiz-screen');
        this.displayQuestion();
        this.updateProgress();
        this.updateScore();
    }

    getRandomQuestions(category, count) {
        const categoryQuestions = [...this.questions[category]];
        const shuffled = categoryQuestions.sort(() => 0.5 - Math.random());
        return shuffled.slice(0, count);
    }

    displayQuestion() {
        const question = this.currentQuiz[this.currentQuestionIndex];
        document.getElementById('question-text').textContent = question.question;
        
        const optionsContainer = document.getElementById('options-container');
        optionsContainer.innerHTML = '';
        
        question.options.forEach((option, index) => {
            const optionElement = document.createElement('div');
            optionElement.className = 'option';
            optionElement.textContent = option;
            optionElement.addEventListener('click', () => this.selectOption(index));
            optionsContainer.appendChild(optionElement);
        });

        document.getElementById('next-question').disabled = true;
        document.getElementById('feedback-container').innerHTML = '';
    }

    selectOption(selectedIndex) {
        const question = this.currentQuiz[this.currentQuestionIndex];
        const options = document.querySelectorAll('.option');
        
        // Disable all options
        options.forEach(option => {
            option.classList.add('disabled');
            option.style.pointerEvents = 'none';
        });

        // Mark correct and incorrect answers
        options.forEach((option, index) => {
            if (index === question.correct) {
                option.classList.add('correct');
            } else if (index === selectedIndex) {
                option.classList.add('incorrect');
            }
        });

        // Store user answer
        this.userAnswers.push({
            question: question.question,
            options: question.options,
            userAnswer: selectedIndex,
            correctAnswer: question.correct,
            explanation: question.explanation,
            isCorrect: selectedIndex === question.correct
        });

        // Update score
        if (selectedIndex === question.correct) {
            this.score++;
        }

        // Show feedback
        this.showFeedback(selectedIndex === question.correct, question.explanation);
        
        // Update score display
        this.updateScore();
        
        // Enable next button
        document.getElementById('next-question').disabled = false;
    }

    showFeedback(isCorrect, explanation) {
        const feedbackContainer = document.getElementById('feedback-container');
        const feedback = document.createElement('div');
        feedback.className = `feedback ${isCorrect ? 'correct' : 'incorrect'}`;
        feedback.innerHTML = `
            <strong>${isCorrect ? '✅ Correct!' : '❌ Incorrect!'}</strong><br>
            ${explanation}
        `;
        feedbackContainer.appendChild(feedback);
    }

    nextQuestion() {
        this.currentQuestionIndex++;
        
        if (this.currentQuestionIndex < this.currentQuiz.length) {
            this.displayQuestion();
            this.updateProgress();
        } else {
            this.showResults();
        }
    }

    updateProgress() {
        const progress = ((this.currentQuestionIndex + 1) / this.totalQuestions) * 100;
        document.querySelector('.progress-fill').style.width = `${progress}%`;
        document.getElementById('current-question').textContent = this.currentQuestionIndex + 1;
        document.getElementById('total-questions').textContent = this.totalQuestions;
    }

    updateScore() {
        document.getElementById('current-score').textContent = this.score;
    }

    showResults() {
        this.showScreen('results-screen');
        
        const percentage = (this.score / this.totalQuestions) * 100;
        
        document.getElementById('final-score').textContent = this.score;
        document.getElementById('final-total').textContent = this.totalQuestions;
        document.getElementById('correct-count').textContent = this.score;
        document.getElementById('accuracy').textContent = `${Math.round(percentage)}%`;
        document.getElementById('quiz-category').textContent = this.getCategoryName(this.selectedCategory);
        
        // Performance message
        const performanceMessage = document.getElementById('performance-message');
        let message, className;
        
        if (percentage >= 90) {
            message = "🌟 Excellent! You're a true expert!";
            className = "excellent";
        } else if (percentage >= 70) {
            message = "👍 Great job! Well done!";
            className = "good";
        } else if (percentage >= 50) {
            message = "👌 Not bad! Keep practicing!";
            className = "average";
        } else {
            message = "📚 Keep studying! You'll do better next time!";
            className = "poor";
        }
        
        performanceMessage.textContent = message;
        performanceMessage.className = `performance-message ${className}`;
    }

    showReview() {
        this.showScreen('review-screen');
        
        const reviewContainer = document.getElementById('review-container');
        reviewContainer.innerHTML = '';
        
        this.userAnswers.forEach((answer, index) => {
            const reviewItem = document.createElement('div');
            reviewItem.className = `review-item ${answer.isCorrect ? 'correct' : 'incorrect'}`;
            
            reviewItem.innerHTML = `
                <div class="review-question">
                    ${index + 1}. ${answer.question}
                </div>
                <div class="review-answers">
                    <div class="review-answer user-answer ${answer.isCorrect ? '' : 'user-incorrect'}">
                        Your answer: ${answer.options[answer.userAnswer]}
                    </div>
                    ${!answer.isCorrect ? `<div class="review-answer correct-answer">
                        Correct answer: ${answer.options[answer.correctAnswer]}
                    </div>` : ''}
                </div>
                <div class="review-status ${answer.isCorrect ? 'correct' : 'incorrect'}">
                    ${answer.isCorrect ? '✅ Correct' : '❌ Incorrect'}
                </div>
                <p style="margin-top: 10px; font-style: italic; color: #666;">
                    ${answer.explanation}
                </p>
            `;
            
            reviewContainer.appendChild(reviewItem);
        });
    }

    getCategoryName(category) {
        const names = {
            general: 'General Knowledge',
            science: 'Science',
            history: 'History',
            sports: 'Sports'
        };
        return names[category] || category;
    }

    resetQuiz() {
        this.selectedCategory = '';
        this.currentQuiz = [];
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.userAnswers = [];
        
        // Reset UI
        document.querySelectorAll('.category-btn').forEach(btn => btn.classList.remove('selected'));
        document.getElementById('start-quiz').disabled = true;
        
        this.showScreen('welcome-screen');
    }

    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById(screenId).classList.add('active');
    }
}

// Initialize the quiz application when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new QuizApp();
});

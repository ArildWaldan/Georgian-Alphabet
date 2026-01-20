// Georgian Alphabet Learning App - Main Application Logic

// State management
const AppState = {
    currentLesson: null,
    completedExercises: new Set(),
    progress: {}
};

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

function initApp() {
    // Load progress from localStorage
    loadProgress();

    // Check which page we're on
    const path = window.location.pathname;
    const page = path.split('/').pop() || 'index.html';

    if (page === 'index.html' || page === '') {
        initHomePage();
    } else if (page === 'lesson.html') {
        initLessonPage();
    } else if (page === 'alphabet.html') {
        initAlphabetPage();
    }
}

// ============================================
// Home Page
// ============================================
function initHomePage() {
    renderLessonsGrid();
}

function renderLessonsGrid() {
    const grid = document.getElementById('lessons-grid');
    if (!grid) return;

    grid.innerHTML = '';

    for (let i = 1; i <= 11; i++) {
        const lesson = LESSONS_DATA[i];
        const isCompleted = AppState.progress[i]?.completed || false;
        const lettersPreview = lesson.letters.map(l => l.georgian).join(' ');

        const card = document.createElement('a');
        card.href = `lesson.html?lesson=${i}`;
        card.className = `lesson-card ${isCompleted ? 'completed' : ''} fade-in stagger-${Math.min(i, 4)}`;

        card.innerHTML = `
            ${isCompleted ? `
                <div class="completion-badge">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                        <polyline points="20 6 9 17 4 12"/>
                    </svg>
                </div>
            ` : ''}
            <span class="lesson-number">Leçon ${i}</span>
            <h3 class="lesson-title">${lesson.subtitle}</h3>
            <div class="lesson-letters">${lettersPreview}</div>
            <p class="lesson-description">${lesson.letters.length} lettres · ${lesson.exercises.length} exercices</p>
        `;

        grid.appendChild(card);
    }
}

// ============================================
// Lesson Page
// ============================================
function initLessonPage() {
    const urlParams = new URLSearchParams(window.location.search);
    const lessonNum = parseInt(urlParams.get('lesson')) || 1;

    if (!LESSONS_DATA[lessonNum]) {
        window.location.href = 'index.html';
        return;
    }

    AppState.currentLesson = lessonNum;
    AppState.completedExercises = new Set();

    renderLessonPage(lessonNum);
}

function renderLessonPage(lessonNum) {
    const lesson = LESSONS_DATA[lessonNum];
    const mainContent = document.querySelector('.main-content');

    if (!mainContent) return;

    // Get all learned letters for keyboard
    const learnedLetters = getLearnedLetters(lessonNum);

    mainContent.innerHTML = `
        <div class="lesson-header">
            <h1>${lesson.title}: ${lesson.subtitle}</h1>
            <div class="lesson-progress">
                <div class="progress-bar">
                    <div class="progress-fill" id="progress-fill" style="width: 0%"></div>
                </div>
                <span class="progress-text" id="progress-text">0 / ${lesson.exercises.length}</span>
            </div>
        </div>

        <section class="letters-intro">
            <h2>Lettres de cette leçon</h2>
            <div class="letters-grid">
                ${lesson.letters.map(letter => `
                    <div class="letter-card">
                        <span class="letter-georgian">${letter.georgian}</span>
                        <div class="letter-info">
                            <h3>${letter.romanization}</h3>
                            <p>${letter.pronunciation}</p>
                        </div>
                    </div>
                `).join('')}
            </div>
        </section>

        <section class="exercises-section">
            <h2>Exercices</h2>
            <p class="exercises-intro">
                Écrivez les mots en alphabet géorgien. Utilisez le clavier ci-dessous ou tapez directement.
            </p>

            <div class="exercise-list" id="exercise-list">
                ${lesson.exercises.map((ex, index) => `
                    <div class="exercise-item" data-index="${index}" data-answer="${ex.georgian}">
                        <div class="exercise-prompt">
                            <div class="prompt-translation">${ex.romanization}</div>
                            <div class="prompt-hint">${ex.hint}</div>
                        </div>
                        <div class="exercise-input-wrapper">
                            <input
                                type="text"
                                class="exercise-input"
                                id="input-${index}"
                                placeholder="Écrivez en géorgien..."
                                autocomplete="off"
                                spellcheck="false"
                            >
                        </div>
                        <div class="exercise-feedback" id="feedback-${index}">
                            <!-- Feedback will appear here -->
                        </div>
                    </div>
                `).join('')}
            </div>

            <div class="keyboard-helper">
                <h3>Clavier géorgien (cliquez pour insérer)</h3>
                <div class="keyboard-grid" id="keyboard-grid">
                    ${learnedLetters.map(letter => `
                        <button class="key-btn" data-letter="${letter}">${letter}</button>
                    `).join('')}
                </div>
            </div>
        </section>

        <nav class="lesson-nav">
            ${lessonNum > 1 ? `
                <a href="lesson.html?lesson=${lessonNum - 1}" class="nav-btn">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M19 12H5M12 19l-7-7 7-7"/>
                    </svg>
                    Leçon ${lessonNum - 1}
                </a>
            ` : '<div></div>'}

            <a href="index.html" class="nav-btn">
                Toutes les leçons
            </a>

            ${lessonNum < 11 ? `
                <a href="lesson.html?lesson=${lessonNum + 1}" class="nav-btn">
                    Leçon ${lessonNum + 1}
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                </a>
            ` : '<div></div>'}
        </nav>

        <!-- Results Modal -->
        <div class="modal-overlay" id="results-modal">
            <div class="modal">
                <div class="modal-icon success">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                        <polyline points="22 4 12 14.01 9 11.01"/>
                    </svg>
                </div>
                <h2>Félicitations !</h2>
                <p>Vous avez terminé la leçon ${lessonNum}</p>
                <div class="modal-score" id="modal-score">100%</div>
                <div class="modal-actions">
                    <a href="index.html" class="btn btn-secondary">Retour aux leçons</a>
                    ${lessonNum < 11 ? `
                        <a href="lesson.html?lesson=${lessonNum + 1}" class="btn btn-primary">
                            Leçon suivante
                            <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M5 12h14M12 5l7 7-7 7"/>
                            </svg>
                        </a>
                    ` : ''}
                </div>
            </div>
        </div>
    `;

    // Add event listeners
    setupExerciseListeners();
    setupKeyboardListeners();
}

function setupExerciseListeners() {
    const inputs = document.querySelectorAll('.exercise-input');
    let activeInput = null;

    inputs.forEach((input, index) => {
        // Track active input for keyboard
        input.addEventListener('focus', () => {
            activeInput = input;
        });

        // Check answer on input
        input.addEventListener('input', (e) => {
            const exerciseItem = input.closest('.exercise-item');
            const correctAnswer = exerciseItem.dataset.answer;
            const userAnswer = input.value.trim();

            // Remove previous states
            exerciseItem.classList.remove('correct', 'incorrect');
            input.classList.remove('correct', 'incorrect');

            if (userAnswer === '') {
                document.getElementById(`feedback-${index}`).innerHTML = '';
                return;
            }

            if (userAnswer === correctAnswer) {
                // Correct answer
                exerciseItem.classList.add('correct');
                input.classList.add('correct');
                AppState.completedExercises.add(index);

                document.getElementById(`feedback-${index}`).innerHTML = `
                    <div class="feedback-icon success">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                            <polyline points="20 6 9 17 4 12"/>
                        </svg>
                    </div>
                    <span class="correct-answer">Correct !</span>
                `;

                // Move to next input after short delay
                setTimeout(() => {
                    const nextInput = document.getElementById(`input-${index + 1}`);
                    if (nextInput && !nextInput.classList.contains('correct')) {
                        nextInput.focus();
                    }
                }, 300);

                updateProgress();
                checkLessonComplete();
            } else if (correctAnswer.startsWith(userAnswer)) {
                // Partial match - keep typing
                document.getElementById(`feedback-${index}`).innerHTML = '';
            } else {
                // Incorrect
                exerciseItem.classList.add('incorrect');
                input.classList.add('incorrect');

                document.getElementById(`feedback-${index}`).innerHTML = `
                    <div class="feedback-icon error">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                            <line x1="18" y1="6" x2="6" y2="18"/>
                            <line x1="6" y1="6" x2="18" y2="18"/>
                        </svg>
                    </div>
                `;
            }
        });

        // Show answer on double-click (hint)
        input.addEventListener('dblclick', () => {
            const exerciseItem = input.closest('.exercise-item');
            const correctAnswer = exerciseItem.dataset.answer;

            document.getElementById(`feedback-${index}`).innerHTML = `
                <span class="correct-answer" style="color: var(--warning-500);">
                    Réponse: ${correctAnswer}
                </span>
            `;
        });
    });

    // Store reference to active input for keyboard
    window.activeExerciseInput = () => activeInput;
}

function setupKeyboardListeners() {
    const keyboardGrid = document.getElementById('keyboard-grid');
    if (!keyboardGrid) return;

    keyboardGrid.addEventListener('click', (e) => {
        if (e.target.classList.contains('key-btn')) {
            const letter = e.target.dataset.letter;
            const activeInput = window.activeExerciseInput?.();

            if (activeInput) {
                // Insert letter at cursor position
                const start = activeInput.selectionStart;
                const end = activeInput.selectionEnd;
                const value = activeInput.value;

                activeInput.value = value.substring(0, start) + letter + value.substring(end);
                activeInput.selectionStart = activeInput.selectionEnd = start + letter.length;

                // Trigger input event to check answer
                activeInput.dispatchEvent(new Event('input'));
                activeInput.focus();
            } else {
                // Focus first empty input
                const inputs = document.querySelectorAll('.exercise-input');
                for (const input of inputs) {
                    if (!input.classList.contains('correct')) {
                        input.focus();
                        input.value += letter;
                        input.dispatchEvent(new Event('input'));
                        break;
                    }
                }
            }
        }
    });
}

function updateProgress() {
    const lesson = LESSONS_DATA[AppState.currentLesson];
    const total = lesson.exercises.length;
    const completed = AppState.completedExercises.size;
    const percentage = Math.round((completed / total) * 100);

    const progressFill = document.getElementById('progress-fill');
    const progressText = document.getElementById('progress-text');

    if (progressFill) progressFill.style.width = `${percentage}%`;
    if (progressText) progressText.textContent = `${completed} / ${total}`;
}

function checkLessonComplete() {
    const lesson = LESSONS_DATA[AppState.currentLesson];
    const total = lesson.exercises.length;
    const completed = AppState.completedExercises.size;

    if (completed === total) {
        // Mark lesson as completed
        AppState.progress[AppState.currentLesson] = {
            completed: true,
            completedAt: new Date().toISOString()
        };
        saveProgress();

        // Show success modal
        setTimeout(() => {
            const modal = document.getElementById('results-modal');
            const scoreEl = document.getElementById('modal-score');

            if (scoreEl) scoreEl.textContent = '100%';
            if (modal) modal.classList.add('active');
        }, 500);
    }
}

// ============================================
// Alphabet Reference Page
// ============================================
function initAlphabetPage() {
    const mainContent = document.querySelector('.main-content');
    if (!mainContent) return;

    mainContent.innerHTML = `
        <div class="lesson-header">
            <h1>L'alphabet géorgien</h1>
            <p class="section-subtitle">Les 33 lettres du მხედრული (Mkhedruli)</p>
        </div>

        <div class="alphabet-grid">
            ${GEORGIAN_ALPHABET.map(letter => `
                <div class="alphabet-card">
                    <span class="letter">${letter.georgian}</span>
                    <span class="romanization">${letter.romanization}</span>
                    <span class="pronunciation">${letter.pronunciation}</span>
                </div>
            `).join('')}
        </div>
    `;
}

// ============================================
// Progress Management
// ============================================
function loadProgress() {
    try {
        const saved = localStorage.getItem('georgian-alphabet-progress');
        if (saved) {
            AppState.progress = JSON.parse(saved);
        }
    } catch (e) {
        console.error('Error loading progress:', e);
        AppState.progress = {};
    }
}

function saveProgress() {
    try {
        localStorage.setItem('georgian-alphabet-progress', JSON.stringify(AppState.progress));
    } catch (e) {
        console.error('Error saving progress:', e);
    }
}

// ============================================
// Utility Functions
// ============================================
function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) modal.classList.remove('active');
}

// Close modal when clicking outside
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal-overlay')) {
        e.target.classList.remove('active');
    }
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Escape to close modal
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal-overlay.active').forEach(modal => {
            modal.classList.remove('active');
        });
    }
});

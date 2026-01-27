// ============================================
// Hox Games - Enhanced Game Engine
// ============================================

// Game Manager
class GameManager {
    constructor() {
        this.currentGame = null;
        this.soundEnabled = true;
        this.theme = 'dark';
        this.gameState = {
            tictac: { playerScore: 0, aiScore: 0 },
            airforce: { highScore: 0 }
        };
    }

    init() {
        console.log('🎮 Hox Games Enhanced Initializing...');
        
        // Setup particles background
        this.createParticles();
        
        // Load saved state
        this.loadGameState();
        
        // Setup event listeners
        this.setupEventListeners();
        
        // Hide loading screen
        this.hideLoadingScreen();
        
        console.log('✅ Hox Games Ready!');
    }

    createParticles() {
        const container = document.querySelector('.particles-container');
        const colors = ['#00ffea', '#ff00ff', '#ffaa00', '#00ff88'];
        
        for (let i = 0; i < 30; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: absolute;
                width: ${Math.random() * 10 + 5}px;
                height: ${Math.random() * 10 + 5}px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                border-radius: 50%;
                opacity: ${Math.random() * 0.3 + 0.1};
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                animation: floatParticle ${Math.random() * 20 + 10}s infinite linear;
                filter: blur(${Math.random() * 3}px);
            `;
            container.appendChild(particle);
        }
        
        // Add animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes floatParticle {
                0% { transform: translate(0, 0) rotate(0deg); }
                25% { transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px) rotate(90deg); }
                50% { transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px) rotate(180deg); }
                75% { transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px) rotate(270deg); }
                100% { transform: translate(0, 0) rotate(360deg); }
            }
        `;
        document.head.appendChild(style);
    }

    hideLoadingScreen() {
        setTimeout(() => {
            const loading = document.getElementById('loading');
            if (loading) {
                loading.classList.add('hidden');
                setTimeout(() => {
                    loading.style.display = 'none';
                    document.querySelector('.games-grid').style.display = 'grid';
                    document.querySelector('.footer').style.display = 'block';
                }, 500);
            }
        }, 1000);
    }

    loadGameState() {
        try {
            const savedState = localStorage.getItem('hoxGamesState');
            if (savedState) {
                this.gameState = JSON.parse(savedState);
                document.getElementById('airforce-highscore').textContent = this.gameState.airforce.highScore;
                document.getElementById('overlay-highscore').textContent = this.gameState.airforce.highScore;
            }
        } catch (e) {
            console.log('Could not load game state:', e);
        }
    }

    saveGameState() {
        try {
            localStorage.setItem('hoxGamesState', JSON.stringify(this.gameState));
        } catch (e) {
            console.log('Could not save game state:', e);
        }
    }

    setupEventListeners() {
        // Back to portfolio button
        document.getElementById('backBtn').addEventListener('click', () => {
            window.location.href = 'index.html';
        });

        // Sound toggle
        document.getElementById('soundBtn').addEventListener('click', () => {
            this.soundEnabled = !this.soundEnabled;
            const icon = document.querySelector('#soundBtn i');
            icon.className = this.soundEnabled ? 'fas fa-volume-up' : 'fas fa-volume-mute';
            this.showNotification(this.soundEnabled ? '🔊 Sound ON' : '🔇 Sound OFF');
        });

        // Theme toggle
        document.getElementById('themeToggle').addEventListener('click', () => {
            this.toggleTheme();
        });

        // Play buttons
        document.querySelectorAll('.btn-play').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const gameName = btn.dataset.game;
                this.startGame(gameName);
            });
        });

        // Game cards click
        document.querySelectorAll('.game-card').forEach(card => {
            card.addEventListener('click', (e) => {
                if (!e.target.closest('.btn-play')) {
                    const gameName = card.dataset.game;
                    this.startGame(gameName);
                }
            });
        });

        // Back buttons in games
        document.querySelectorAll('.btn-back').forEach(btn => {
            btn.addEventListener('click', () => {
                this.showGameMenu();
            });
        });
    }

    toggleTheme() {
        this.theme = this.theme === 'dark' ? 'light' : 'dark';
        const icon = document.querySelector('#themeToggle i');
        
        if (this.theme === 'light') {
            document.documentElement.style.setProperty('--dark', '#f0f0f0');
            document.documentElement.style.setProperty('--darker', '#e0e0e0');
            document.documentElement.style.setProperty('--light', '#333333');
            icon.className = 'fas fa-moon';
        } else {
            document.documentElement.style.setProperty('--dark', '#0a0a1a');
            document.documentElement.style.setProperty('--darker', '#050510');
            document.documentElement.style.setProperty('--light', '#a5b4fc');
            icon.className = 'fas fa-sun';
        }
        
        this.showNotification(`Theme: ${this.theme.toUpperCase()}`);
    }

    startGame(gameName) {
        console.log(`🎮 Starting ${gameName}...`);
        
        // Hide games grid and footer
        document.querySelector('.games-grid').style.display = 'none';
        document.querySelector('.footer').style.display = 'none';
        
        // Hide all game containers
        document.querySelectorAll('.game-container').forEach(container => {
            container.style.display = 'none';
        });
        
        // Show selected game
        const container = document.getElementById(`${gameName}-container`);
        if (container) {
            container.style.display = 'block';
            this.currentGame = gameName;
            
            // Initialize specific game
            setTimeout(() => {
                switch(gameName) {
                    case 'tictac':
                        new TicTacToeGame().init();
                        break;
                    case 'tebakgambar':
                        new TebakGambarGame().init();
                        break;
                    case 'airforce':
                        new AirForceGame().init();
                        break;
                    case 'math':
                        new MathChallengeGame().init();
                        break;
                }
            }, 100);
        }
    }

    showGameMenu() {
        this.currentGame = null;
        
        // Hide all game containers
        document.querySelectorAll('.game-container').forEach(container => {
            container.style.display = 'none';
        });
        
        // Show games grid and footer
        document.querySelector('.games-grid').style.display = 'grid';
        document.querySelector('.footer').style.display = 'block';
    }

    showNotification(text) {
        console.log(`💬 ${text}`);
    }
}

// ============================================
// TIC TAC TOE GAME
// ============================================
class TicTacToeGame {
    constructor() {
        this.board = Array(9).fill('');
        this.currentPlayer = 'X';
        this.gameActive = true;
        this.difficulty = 'medium';
        this.moveHistory = [];
    }

    init() {
        console.log('❌⭕ Initializing Tic Tac Toe...');
        this.createBoard();
        this.setupEventListeners();
        this.updateUI();
    }

    createBoard() {
        const boardElement = document.getElementById('tictac-board');
        boardElement.innerHTML = '';
        
        for (let i = 0; i < 9; i++) {
            const cell = document.createElement('div');
            cell.className = 'cell';
            cell.dataset.index = i;
            cell.addEventListener('click', () => this.handleCellClick(i));
            boardElement.appendChild(cell);
        }
    }

    setupEventListeners() {
        // Difficulty buttons
        document.querySelectorAll('.diff-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.diff-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.difficulty = e.target.dataset.difficulty;
                this.updateStatus(`AI Difficulty: ${this.difficulty.toUpperCase()}`);
            });
        });

        // Restart button
        document.getElementById('restart-tictac').addEventListener('click', () => {
            this.restart();
        });

        // Hint button
        document.getElementById('hint-tictac').addEventListener('click', () => {
            this.showHint();
        });

        // Undo button
        document.getElementById('undo-tictac').addEventListener('click', () => {
            this.undoMove();
        });
    }

    handleCellClick(index) {
        if (!this.gameActive || this.board[index] !== '' || this.currentPlayer !== 'X') return;

        this.makeMove(index, 'X');
        
        if (this.checkWinner('X')) {
            this.gameActive = false;
            this.updateStatus('🎉 You win!');
            this.updateScores('player');
            return;
        }

        if (this.isBoardFull()) {
            this.gameActive = false;
            this.updateStatus('🤝 Draw!');
            return;
        }

        this.currentPlayer = 'O';
        this.updateStatus('🤖 AI thinking...');
        
        setTimeout(() => this.makeAIMove(), 800);
    }

    makeMove(index, player) {
        this.board[index] = player;
        this.moveHistory.push({ index, player });
        
        const cell = document.querySelector(`.cell[data-index="${index}"]`);
        if (cell) {
            cell.textContent = player;
            cell.classList.add(player.toLowerCase());
            
            // Animation
            cell.style.transform = 'scale(0)';
            setTimeout(() => {
                cell.style.transform = 'scale(1)';
            }, 10);
        }
    }

    makeAIMove() {
        if (!this.gameActive || this.currentPlayer !== 'O') return;

        let move;
        switch(this.difficulty) {
            case 'easy':
                move = this.getRandomMove();
                break;
            case 'medium':
                move = this.getMediumMove();
                break;
            case 'hard':
                move = this.getBestMove();
                break;
        }

        if (move !== -1) {
            this.makeMove(move, 'O');
            
            if (this.checkWinner('O')) {
                this.gameActive = false;
                this.updateStatus('🤖 AI wins!');
                this.updateScores('ai');
                return;
            }

            if (this.isBoardFull()) {
                this.gameActive = false;
                this.updateStatus('🤝 Draw!');
                return;
            }

            this.currentPlayer = 'X';
            this.updateStatus('🎮 Your turn (X)');
        }
    }

    getRandomMove() {
        const emptySpots = this.board
            .map((cell, index) => cell === '' ? index : null)
            .filter(index => index !== null);
        
        return emptySpots.length > 0 ? 
            emptySpots[Math.floor(Math.random() * emptySpots.length)] : -1;
    }

    getMediumMove() {
        // Try to win
        for (let i = 0; i < 9; i++) {
            if (this.board[i] === '') {
                this.board[i] = 'O';
                if (this.checkWinner('O')) {
                    this.board[i] = '';
                    return i;
                }
                this.board[i] = '';
            }
        }

        // Try to block
        for (let i = 0; i < 9; i++) {
            if (this.board[i] === '') {
                this.board[i] = 'X';
                if (this.checkWinner('X')) {
                    this.board[i] = '';
                    return i;
                }
                this.board[i] = '';
            }
        }

        // Take center
        if (this.board[4] === '') return 4;

        // Take random corner
        const corners = [0, 2, 6, 8].filter(i => this.board[i] === '');
        if (corners.length > 0) return corners[Math.floor(Math.random() * corners.length)];

        // Take random side
        return this.getRandomMove();
    }

    getBestMove() {
        let bestScore = -Infinity;
        let bestMove = -1;

        for (let i = 0; i < 9; i++) {
            if (this.board[i] === '') {
                this.board[i] = 'O';
                let score = this.minimax(0, false);
                this.board[i] = '';
                
                if (score > bestScore) {
                    bestScore = score;
                    bestMove = i;
                }
            }
        }

        return bestMove;
    }

    minimax(depth, isMaximizing) {
        if (this.checkWinner('O')) return 10 - depth;
        if (this.checkWinner('X')) return depth - 10;
        if (this.isBoardFull()) return 0;

        if (isMaximizing) {
            let bestScore = -Infinity;
            for (let i = 0; i < 9; i++) {
                if (this.board[i] === '') {
                    this.board[i] = 'O';
                    let score = this.minimax(depth + 1, false);
                    this.board[i] = '';
                    bestScore = Math.max(score, bestScore);
                }
            }
            return bestScore;
        } else {
            let bestScore = Infinity;
            for (let i = 0; i < 9; i++) {
                if (this.board[i] === '') {
                    this.board[i] = 'X';
                    let score = this.minimax(depth + 1, true);
                    this.board[i] = '';
                    bestScore = Math.min(score, bestScore);
                }
            }
            return bestScore;
        }
    }

    checkWinner(player) {
        const winPatterns = [
            [0,1,2], [3,4,5], [6,7,8],
            [0,3,6], [1,4,7], [2,5,8],
            [0,4,8], [2,4,6]
        ];

        return winPatterns.some(pattern => {
            return pattern.every(index => this.board[index] === player);
        });
    }

    isBoardFull() {
        return this.board.every(cell => cell !== '');
    }

    updateStatus(message) {
        document.getElementById('tictac-status').innerHTML = message;
    }

    updateUI() {
        const playerScore = document.getElementById('player-score');
        const aiScore = document.getElementById('ai-score');
        
        if (playerScore) playerScore.textContent = window.gameManager.gameState.tictac.playerScore;
        if (aiScore) aiScore.textContent = window.gameManager.gameState.tictac.aiScore;
    }

    updateScores(winner) {
        if (winner === 'player') {
            window.gameManager.gameState.tictac.playerScore++;
        } else if (winner === 'ai') {
            window.gameManager.gameState.tictac.aiScore++;
        }
        window.gameManager.saveGameState();
        this.updateUI();
    }

    showHint() {
        if (!this.gameActive || this.currentPlayer !== 'X') {
            this.updateStatus('No hint available');
            return;
        }

        const bestMove = this.difficulty === 'hard' ? this.getBestMove() : this.getMediumMove();
        if (bestMove !== -1) {
            const cell = document.querySelector(`.cell[data-index="${bestMove}"]`);
            if (cell) {
                cell.style.boxShadow = '0 0 20px gold';
                setTimeout(() => {
                    cell.style.boxShadow = '';
                }, 2000);
                this.updateStatus('💡 Hint: Try the glowing cell!');
            }
        }
    }

    undoMove() {
        if (this.moveHistory.length < 2 || !this.gameActive) {
            this.updateStatus('Cannot undo');
            return;
        }

        // Remove last two moves (player + AI)
        for (let i = 0; i < 2; i++) {
            const move = this.moveHistory.pop();
            if (move) {
                this.board[move.index] = '';
                const cell = document.querySelector(`.cell[data-index="${move.index}"]`);
                if (cell) {
                    cell.textContent = '';
                    cell.className = 'cell';
                }
            }
        }

        this.currentPlayer = 'X';
        this.updateStatus('↩️ Move undone. Your turn (X)');
    }

    restart() {
        this.board = Array(9).fill('');
        this.currentPlayer = 'X';
        this.gameActive = true;
        this.moveHistory = [];
        
        document.querySelectorAll('#tictac-board .cell').forEach(cell => {
            cell.textContent = '';
            cell.className = 'cell';
        });
        
        this.updateStatus('🔄 Game restarted. Your turn (X)');
    }
}

// ============================================
// TEBAK GAMBAR GAME
// ============================================
class TebakGambarGame {
    constructor() {
        this.level = 1;
        this.score = 0;
        this.streak = 0;
        this.hints = 3;
        this.skips = 2;
        this.questions = this.generateQuestions();
        this.currentQuestion = null;
    }

    generateQuestions() {
        return [
            { emoji: "🦁", question: "Hewan apakah ini?", options: ["Singa", "Harimau", "Cheetah", "Jaguar"], answer: 0 },
            { emoji: "🚗", question: "Kendaraan apakah ini?", options: ["Mobil", "Motor", "Bus", "Truk"], answer: 0 },
            { emoji: "🍎", question: "Buah apakah ini?", options: ["Apel", "Jeruk", "Pisang", "Anggur"], answer: 0 },
            { emoji: "🏀", question: "Olahraga apakah ini?", options: ["Basket", "Sepak Bola", "Voli", "Tenis"], answer: 0 },
            { emoji: "🎸", question: "Alat musik apakah ini?", options: ["Gitar", "Piano", "Drum", "Biola"], answer: 0 },
            { emoji: "🌙", question: "Benda langit apakah ini?", options: ["Bulan", "Matahari", "Bintang", "Planet"], answer: 0 },
            { emoji: "🐳", question: "Hewan laut apakah ini?", options: ["Paus", "Hiu", "Lumba-lumba", "Gurita"], answer: 0 },
            { emoji: "🍕", question: "Makanan apakah ini?", options: ["Pizza", "Burger", "Pasta", "Sushi"], answer: 0 },
            { emoji: "🚀", question: "Kendaraan apakah ini?", options: ["Roket", "Pesawat", "Helikopter", "Satelit"], answer: 0 },
            { emoji: "🎨", question: "Aktivitas apakah ini?", options: ["Melukis", "Menari", "Menyanyi", "Memasak"], answer: 0 },
            { emoji: "🐘", question: "Hewan apakah ini?", options: ["Gajah", "Badak", "Kuda Nil", "Jerapah"], answer: 0 },
            { emoji: "🎭", question: "Seni apakah ini?", options: ["Teater", "Film", "Musik", "Tari"], answer: 0 },
            { emoji: "⚓", question: "Benda apakah ini?", options: ["Jangkar", "Kapal", "Laut", "Pelabuhan"], answer: 0 },
            { emoji: "🎯", question: "Aktivitas apakah ini?", options: ["Panahan", "Menembak", "Bermain Dart", "Olahraga"], answer: 0 },
            { emoji: "🏰", question: "Bangunan apakah ini?", options: ["Kastil", "Rumah", "Gedung", "Istana"], answer: 0 }
        ];
    }

    init() {
        console.log('🖼️ Initializing Tebak Gambar...');
        this.loadQuestion();
        this.setupEventListeners();
        this.updateUI();
    }

    loadQuestion() {
        if (this.level - 1 >= this.questions.length) {
            this.showGameComplete();
            return;
        }
        
        this.currentQuestion = this.questions[this.level - 1];
        
        document.getElementById('emoji-display').textContent = this.currentQuestion.emoji;
        document.getElementById('question').textContent = this.currentQuestion.question;
        
        const optionsGrid = document.getElementById('options-grid');
        optionsGrid.innerHTML = '';
        
        // Shuffle options
        const shuffledOptions = [...this.currentQuestion.options];
        for (let i = shuffledOptions.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffledOptions[i], shuffledOptions[j]] = [shuffledOptions[j], shuffledOptions[i]];
        }
        
        shuffledOptions.forEach((option, index) => {
            const button = document.createElement('button');
            button.className = 'option-btn';
            button.textContent = option;
            button.addEventListener('click', () => this.checkAnswer(index, option));
            optionsGrid.appendChild(button);
        });
        
        // Update UI
        this.updateUI();
    }

    setupEventListeners() {
        document.getElementById('hint-btn').addEventListener('click', () => {
            this.useHint();
        });

        document.getElementById('skip-btn').addEventListener('click', () => {
            this.skipQuestion();
        });

        document.getElementById('next-btn').addEventListener('click', () => {
            this.nextQuestion();
        });
    }

    checkAnswer(index, selectedAnswer) {
        const isCorrect = selectedAnswer === this.currentQuestion.options[this.currentQuestion.answer];
        const buttons = document.querySelectorAll('#options-grid .option-btn');
        
        buttons.forEach(btn => btn.disabled = true);
        
        if (isCorrect) {
            this.streak++;
            const points = 10 + (this.streak * 2);
            this.score += points;
            
            document.getElementById('feedback').innerHTML = `✅ Correct! +${points} points <i class="fas fa-fire"></i> Streak: ${this.streak}x`;
            document.getElementById('feedback').style.color = '#00ff88';
            
            buttons.forEach((btn, i) => {
                if (btn.textContent === this.currentQuestion.options[this.currentQuestion.answer]) {
                    btn.classList.add('correct');
                }
            });
        } else {
            this.streak = 0;
            document.getElementById('feedback').innerHTML = `❌ Wrong! Answer: ${this.currentQuestion.options[this.currentQuestion.answer]}`;
            document.getElementById('feedback').style.color = '#ff5555';
            
            buttons.forEach((btn, i) => {
                if (btn.textContent === this.currentQuestion.options[this.currentQuestion.answer]) {
                    btn.classList.add('correct');
                } else if (btn.textContent === selectedAnswer) {
                    btn.classList.add('wrong');
                }
            });
        }
        
        setTimeout(() => {
            document.getElementById('next-btn').style.display = 'block';
        }, 1000);
        
        this.updateUI();
    }

    useHint() {
        if (this.hints <= 0) {
            document.getElementById('feedback').textContent = 'No hints left!';
            return;
        }
        
        this.hints--;
        const buttons = document.querySelectorAll('#options-grid .option-btn');
        const wrongButtons = Array.from(buttons).filter(btn => 
            btn.textContent !== this.currentQuestion.options[this.currentQuestion.answer]
        );
        
        // Remove 2 wrong answers
        for (let i = 0; i < 2 && wrongButtons.length > 0; i++) {
            const randomIndex = Math.floor(Math.random() * wrongButtons.length);
            wrongButtons[randomIndex].style.display = 'none';
            wrongButtons.splice(randomIndex, 1);
        }
        
        document.querySelector('.hint-count').textContent = this.hints;
        document.getElementById('feedback').textContent = `Hint used! ${this.hints} hints left`;
    }

    skipQuestion() {
        if (this.skips <= 0) {
            document.getElementById('feedback').textContent = 'No skips left!';
            return;
        }
        
        this.skips--;
        this.nextQuestion();
        document.querySelector('.skip-count').textContent = this.skips;
    }

    nextQuestion() {
        this.level++;
        this.loadQuestion();
        document.getElementById('next-btn').style.display = 'none';
        document.getElementById('feedback').textContent = 'Select the correct answer!';
        document.getElementById('feedback').style.color = '#a5b4fc';
    }

    updateUI() {
        document.getElementById('current-level').textContent = this.level;
        document.getElementById('game-score').textContent = this.score;
        document.getElementById('streak').textContent = this.streak;
        
        const progress = (this.level / this.questions.length) * 100;
        document.getElementById('level-progress').style.width = `${progress}%`;
        
        document.querySelector('.hint-count').textContent = this.hints;
        document.querySelector('.skip-count').textContent = this.skips;
    }

    showGameComplete() {
        alert(`🎉 Game Completed!\nFinal Score: ${this.score}\nLevels Completed: ${this.level - 1}`);
        window.gameManager.showGameMenu();
    }
}

// ============================================
// AIR FORCE GAME (REVISED VERSION)
// ============================================
class AirForceGame {
    constructor() {
        this.canvas = null;
        this.ctx = null;
        this.score = 0;
        this.highScore = window.gameManager.gameState.airforce.highScore;
        this.health = 100;
        this.ammo = Infinity;
        this.gameActive = false;
        this.paused = false;
        this.autoShoot = true;
        this.shootInterval = null;
        this.shootRate = 150;
        
        this.player = {
            x: 0, y: 0,
            width: 60, height: 40,
            speed: 8,
            color: '#00ffea'
        };
        
        this.bullets = [];
        this.enemies = [];
        this.explosions = [];
        this.powerups = [];
        this.keys = {};
        
        // Game settings
        this.enemySpawnRate = 0.03;
        this.powerupSpawnRate = 0.005;
        this.difficulty = 1;
    }

    init() {
        console.log('✈️ Initializing Air Force (Revised)...');
        this.canvas = document.getElementById('game-canvas');
        this.ctx = this.canvas.getContext('2d');
        
        // Set canvas size - DIPERBESAR
        this.canvas.width = this.canvas.clientWidth;
        this.canvas.height = 550; // Tinggi ditambah untuk ruang lebih
        
        // Initialize player position
        this.player.x = this.canvas.width / 2 - this.player.width / 2;
        this.player.y = this.canvas.height / 2;
        
        this.setupEventListeners();
        this.updateUI();
        this.draw();
        
        // Update high score display
        document.getElementById('overlay-highscore').textContent = this.highScore;
    }

    setupEventListeners() {
        // Start game button
        document.getElementById('start-game').addEventListener('click', () => {
            this.startGame();
        });

        // Restart button
        document.getElementById('restart-airforce').addEventListener('click', () => {
            this.restartGame();
        });

        // Pause button
        document.getElementById('pause-airforce').addEventListener('click', () => {
            this.togglePause();
        });

        // Keyboard controls (optional, untuk PC)
        document.addEventListener('keydown', (e) => {
            this.keys[e.key] = true;
            
            if (e.key === ' ' && this.gameActive && !this.paused) {
                e.preventDefault();
                this.shoot();
            }
            
            if (e.key === 'p' || e.key === 'P') {
                this.togglePause();
            }
        });

        document.addEventListener('keyup', (e) => {
            this.keys[e.key] = false;
        });

        // Mouse movement untuk gerak pesawat
        this.canvas.addEventListener('mousemove', (e) => {
            if (this.gameActive && !this.paused) {
                const rect = this.canvas.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                // Smooth movement ke posisi kursor
                this.player.x = x - this.player.width / 2;
                this.player.y = y - this.player.height / 2;
                
                // Keep in bounds
                this.player.x = Math.max(0, Math.min(this.canvas.width - this.player.width, this.player.x));
                this.player.y = Math.max(0, Math.min(this.canvas.height - this.player.height, this.player.y));
            }
        });

        // Touch controls untuk mobile
        this.canvas.addEventListener('touchmove', (e) => {
            e.preventDefault();
            if (this.gameActive && !this.paused) {
                const rect = this.canvas.getBoundingClientRect();
                const touch = e.touches[0];
                const x = touch.clientX - rect.left;
                const y = touch.clientY - rect.top;
                
                // Smooth movement untuk touch
                this.player.x = x - this.player.width / 2;
                this.player.y = y - this.player.height / 2;
                
                // Keep in bounds
                this.player.x = Math.max(0, Math.min(this.canvas.width - this.player.width, this.player.x));
                this.player.y = Math.max(0, Math.min(this.canvas.height - this.player.height, this.player.y));
            }
        }, { passive: false });

        // Click/Tap untuk menembak
        this.canvas.addEventListener('mousedown', (e) => {
            if (this.gameActive && !this.paused) {
                this.shoot();
                // Start auto shooting ketika mouse ditekan
                this.startAutoShoot();
            }
        });

        this.canvas.addEventListener('touchstart', (e) => {
            e.preventDefault();
            if (this.gameActive && !this.paused) {
                this.shoot();
                // Start auto shooting ketika touch
                this.startAutoShoot();
            }
        }, { passive: false });

        // Stop auto shoot ketika mouse/touch dilepas
        this.canvas.addEventListener('mouseup', () => {
            this.stopAutoShoot();
        });

        this.canvas.addEventListener('touchend', (e) => {
            e.preventDefault();
            this.stopAutoShoot();
        });
    }

    startAutoShoot() {
        if (!this.autoShoot || this.shootInterval) return;
        
        this.shootInterval = setInterval(() => {
            if (this.gameActive && !this.paused) {
                this.shoot();
            }
        }, this.shootRate);
    }

    stopAutoShoot() {
        if (this.shootInterval) {
            clearInterval(this.shootInterval);
            this.shootInterval = null;
        }
    }

    startGame() {
        console.log('🚀 Starting Air Force game...');
        this.resetGame();
        this.gameActive = true;
        document.getElementById('start-overlay').style.display = 'none';
        this.gameLoop();
    }

    resetGame() {
        this.score = 0;
        this.health = 100;
        this.ammo = Infinity;
        this.bullets = [];
        this.enemies = [];
        this.explosions = [];
        this.powerups = [];
        this.difficulty = 1;
        this.player.x = this.canvas.width / 2 - this.player.width / 2;
        this.player.y = this.canvas.height / 2;
        this.stopAutoShoot();
    }

    togglePause() {
        if (!this.gameActive) return;
        
        this.paused = !this.paused;
        const btn = document.getElementById('pause-airforce');
        const icon = btn.querySelector('i');
        
        if (this.paused) {
            icon.className = 'fas fa-play';
            btn.innerHTML = '<i class="fas fa-play"></i> Resume';
            this.stopAutoShoot();
        } else {
            icon.className = 'fas fa-pause';
            btn.innerHTML = '<i class="fas fa-pause"></i> Pause';
            this.gameLoop();
        }
    }

    gameLoop() {
        if (!this.gameActive || this.paused) return;

        this.update();
        this.draw();
        requestAnimationFrame(() => this.gameLoop());
    }

    update() {
        // Keyboard movement (optional backup)
        if (this.keys['ArrowLeft'] || this.keys['a']) {
            this.player.x -= this.player.speed;
        }
        if (this.keys['ArrowRight'] || this.keys['d']) {
            this.player.x += this.player.speed;
        }
        if (this.keys['ArrowUp'] || this.keys['w']) {
            this.player.y -= this.player.speed;
        }
        if (this.keys['ArrowDown'] || this.keys['s']) {
            this.player.y += this.player.speed;
        }

        // Keep player in bounds
        this.player.x = Math.max(0, Math.min(this.canvas.width - this.player.width, this.player.x));
        this.player.y = Math.max(0, Math.min(this.canvas.height - this.player.height, this.player.y));

        // Update bullets
        this.bullets = this.bullets.filter(bullet => {
            bullet.y -= 12;
            bullet.x += Math.sin(bullet.y * 0.05) * 2; // Wave effect
            
            // Remove if off screen
            return bullet.y > -20;
        });

        // Spawn enemies
        if (Math.random() < this.enemySpawnRate) {
            this.spawnEnemy();
        }

        // Spawn powerups
        if (Math.random() < this.powerupSpawnRate) {
            this.spawnPowerup();
        }

        // Update enemies
        this.enemies = this.enemies.filter(enemy => {
            enemy.y += 3 + this.difficulty * 0.5;
            enemy.x += Math.sin(enemy.y * 0.05) * 2; // Wave movement

            // Check collision with player
            if (this.checkCollision(this.player, enemy)) {
                this.health -= 25;
                this.createExplosion(enemy.x, enemy.y, enemy.size);
                return false;
            }

            // Check collision with bullets
            let hit = false;
            for (let i = this.bullets.length - 1; i >= 0; i--) {
                if (this.checkCollision(this.bullets[i], enemy)) {
                    this.score += 10;
                    this.createExplosion(enemy.x, enemy.y, enemy.size);
                    this.bullets.splice(i, 1);
                    hit = true;
                    break;
                }
            }

            return !hit && enemy.y < this.canvas.height + 50;
        });

        // Update powerups
        this.powerups = this.powerups.filter(powerup => {
            powerup.y += 2;

            // Check collision with player
            if (this.checkCollision(this.player, powerup)) {
                this.collectPowerup(powerup.type);
                return false;
            }

            return powerup.y < this.canvas.height;
        });

        // Update explosions
        this.explosions = this.explosions.filter(explosion => {
            explosion.life--;
            return explosion.life > 0;
        });

        // Increase difficulty over time
        this.difficulty = 1 + Math.floor(this.score / 500);

        // Update high score
        if (this.score > this.highScore) {
            this.highScore = this.score;
            window.gameManager.gameState.airforce.highScore = this.highScore;
            window.gameManager.saveGameState();
        }

        // Check game over
        if (this.health <= 0) {
            this.gameOver();
        }

        this.updateUI();
    }

    draw() {
        // Clear canvas with gradient background
        const gradient = this.ctx.createLinearGradient(0, 0, 0, this.canvas.height);
        gradient.addColorStop(0, '#000428');
        gradient.addColorStop(1, '#004e92');
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // Draw stars
        this.drawStars();

        // Draw player (jet)
        this.drawPlayer();

        // Draw bullets
        this.bullets.forEach(bullet => {
            this.ctx.fillStyle = '#FFEB3B';
            this.ctx.beginPath();
            this.ctx.arc(bullet.x, bullet.y, bullet.size, 0, Math.PI * 2);
            this.ctx.fill();
            
            // Glow effect
            this.ctx.shadowColor = '#FFEB3B';
            this.ctx.shadowBlur = 10;
            this.ctx.fill();
            this.ctx.shadowBlur = 0;
        });

        // Draw enemies
        this.enemies.forEach(enemy => {
            // Enemy ship
            this.ctx.fillStyle = enemy.color;
            this.ctx.beginPath();
            this.ctx.moveTo(enemy.x, enemy.y);
            this.ctx.lineTo(enemy.x - enemy.size, enemy.y + enemy.size * 2);
            this.ctx.lineTo(enemy.x + enemy.size, enemy.y + enemy.size * 2);
            this.ctx.closePath();
            this.ctx.fill();
            
            // Glow effect
            this.ctx.shadowColor = enemy.color;
            this.ctx.shadowBlur = 15;
            this.ctx.fill();
            this.ctx.shadowBlur = 0;
        });

        // Draw powerups
        this.powerups.forEach(powerup => {
            this.ctx.fillStyle = powerup.color;
            this.ctx.beginPath();
            this.ctx.arc(powerup.x, powerup.y, powerup.size, 0, Math.PI * 2);
            this.ctx.fill();
            
            // Pulsing effect
            this.ctx.shadowColor = powerup.color;
            this.ctx.shadowBlur = 20;
            this.ctx.fill();
            this.ctx.shadowBlur = 0;
            
            // Draw icon
            this.ctx.fillStyle = 'white';
            this.ctx.font = 'bold 20px Arial';
            this.ctx.textAlign = 'center';
            this.ctx.textBaseline = 'middle';
            this.ctx.fillText(powerup.icon, powerup.x, powerup.y);
        });

        // Draw explosions
        this.explosions.forEach(explosion => {
            const alpha = explosion.life / 30;
            this.ctx.fillStyle = `rgba(255, ${100 + explosion.life * 5}, 0, ${alpha})`;
            this.ctx.beginPath();
            this.ctx.arc(explosion.x, explosion.y, explosion.size * (1 - alpha), 0, Math.PI * 2);
            this.ctx.fill();
            
            this.ctx.fillStyle = `rgba(255, 255, 100, ${alpha * 0.5})`;
            this.ctx.beginPath();
            this.ctx.arc(explosion.x, explosion.y, explosion.size * 0.5 * (1 - alpha), 0, Math.PI * 2);
            this.ctx.fill();
        });

        // Draw HUD
        this.drawHUD();
    }

    drawStars() {
        this.ctx.fillStyle = 'white';
        for (let i = 0; i < 100; i++) {
            const x = Math.random() * this.canvas.width;
            const y = Math.random() * this.canvas.height;
            const size = Math.random() * 2;
            this.ctx.beginPath();
            this.ctx.arc(x, y, size, 0, Math.PI * 2);
            this.ctx.fill();
        }
    }

    drawPlayer() {
        // Jet body
        this.ctx.fillStyle = this.player.color;
        this.ctx.beginPath();
        
        // Main body
        this.ctx.moveTo(this.player.x + this.player.width/2, this.player.y);
        this.ctx.lineTo(this.player.x + this.player.width, this.player.y + this.player.height/3);
        this.ctx.lineTo(this.player.x + this.player.width, this.player.y + this.player.height*2/3);
        this.ctx.lineTo(this.player.x + this.player.width/2, this.player.y + this.player.height);
        this.ctx.lineTo(this.player.x, this.player.y + this.player.height*2/3);
        this.ctx.lineTo(this.player.x, this.player.y + this.player.height/3);
        this.ctx.closePath();
        this.ctx.fill();
        
        // Cockpit
        this.ctx.fillStyle = '#00aaff';
        this.ctx.beginPath();
        this.ctx.arc(this.player.x + this.player.width/2, this.player.y + this.player.height/2, this.player.width/4, 0, Math.PI * 2);
        this.ctx.fill();
        
        // Wings
        this.ctx.fillStyle = '#00ccff';
        this.ctx.fillRect(this.player.x - 15, this.player.y + this.player.height/2 - 5, 15, 10);
        this.ctx.fillRect(this.player.x + this.player.width, this.player.y + this.player.height/2 - 5, 15, 10);
        
        // Engine glow
        this.ctx.fillStyle = '#ffff00';
        this.ctx.beginPath();
        this.ctx.ellipse(this.player.x + this.player.width/2, this.player.y + this.player.height, 10, 5, 0, 0, Math.PI * 2);
        this.ctx.fill();
        
        // Glow effect
        this.ctx.shadowColor = this.player.color;
        this.ctx.shadowBlur = 20;
        this.ctx.fill();
        this.ctx.shadowBlur = 0;
    }

    drawHUD() {
        // Score
        this.ctx.fillStyle = 'white';
        this.ctx.font = 'bold 20px Arial';
        this.ctx.textAlign = 'left';
        this.ctx.fillText(`SCORE: ${this.score}`, 10, 30);
        
        // Health
        this.ctx.fillText(`HEALTH: ${Math.round(this.health)}%`, 10, 60);
        
        // High Score
        this.ctx.textAlign = 'right';
        this.ctx.fillText(`HIGH SCORE: ${this.highScore}`, this.canvas.width - 10, 30);
        
        // Difficulty
        this.ctx.fillText(`WAVE: ${this.difficulty}`, this.canvas.width - 10, 60);
        
        // Controls hint
        this.ctx.textAlign = 'center';
        this.ctx.font = '14px Arial';
        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
        this.ctx.fillText('Move: Mouse/Touch | Shoot: Click/Tap', this.canvas.width/2, this.canvas.height - 20);
        
        // Pause indicator
        if (this.paused) {
            this.ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
            this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
            this.ctx.fillStyle = 'white';
            this.ctx.font = 'bold 40px Arial';
            this.ctx.textAlign = 'center';
            this.ctx.fillText('PAUSED', this.canvas.width/2, this.canvas.height/2);
            this.ctx.font = '20px Arial';
            this.ctx.fillText('Click Resume button to continue', this.canvas.width/2, this.canvas.height/2 + 50);
        }
    }

    shoot() {
        if (this.ammo <= 0) return;
        
        this.bullets.push({
            x: this.player.x + this.player.width/2,
            y: this.player.y,
            size: 4,
            color: '#FFEB3B'
        });
        
        if (this.ammo !== Infinity) {
            this.ammo--;
        }
    }

    spawnEnemy() {
        const types = [
            { color: '#ff5555', size: 15, score: 10 },
            { color: '#ffaa00', size: 20, score: 20 },
            { color: '#ff00ff', size: 25, score: 30 }
        ];
        
        const type = types[Math.floor(Math.random() * types.length)];
        const size = type.size + Math.random() * 10;
        
        this.enemies.push({
            x: Math.random() * (this.canvas.width - size * 2) + size,
            y: -size,
            size: size,
            color: type.color,
            score: type.score
        });
    }

    spawnPowerup() {
        const types = [
            { type: 'health', color: '#00ff88', icon: '❤️', size: 15 },
            { type: 'ammo', color: '#00aaff', icon: '⚡', size: 15 },
            { type: 'shield', color: '#aa00ff', icon: '🛡️', size: 15 }
        ];
        
        const powerup = types[Math.floor(Math.random() * types.length)];
        
        this.powerups.push({
            x: Math.random() * (this.canvas.width - powerup.size * 2) + powerup.size,
            y: -powerup.size,
            size: powerup.size,
            color: powerup.color,
            icon: powerup.icon,
            type: powerup.type
        });
    }

    createExplosion(x, y, size) {
        this.explosions.push({
            x: x,
            y: y,
            size: size * 2,
            life: 30
        });
    }

    collectPowerup(type) {
        switch(type) {
            case 'health':
                this.health = Math.min(100, this.health + 30);
                break;
            case 'ammo':
                this.ammo = this.ammo === Infinity ? Infinity : this.ammo + 50;
                break;
            case 'shield':
                // Temporary invincibility would be implemented here
                break;
        }
        
        this.createExplosion(this.player.x + this.player.width/2, this.player.y + this.player.height/2, 10);
    }

    checkCollision(obj1, obj2) {
        // Simple circle collision detection
        const dx = obj1.x - obj2.x;
        const dy = obj1.y - obj2.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        const radius1 = obj1.width ? Math.max(obj1.width, obj1.height) / 2 : obj1.size;
        const radius2 = obj2.width ? Math.max(obj2.width, obj2.height) / 2 : obj2.size;
        
        return distance < radius1 + radius2;
    }

    updateUI() {
        document.getElementById('score-display').textContent = this.score;
        document.getElementById('health-display').textContent = `${Math.round(this.health)}%`;
        document.getElementById('highscore-display').textContent = this.highScore;
        document.getElementById('ammo-display').textContent = this.ammo === Infinity ? '∞' : this.ammo;
        
        // Update health bar
        const healthBar = document.getElementById('health-bar');
        if (healthBar) {
            healthBar.style.width = `${this.health}%`;
            healthBar.style.background = this.health > 50 ? '#00ff88' : 
                                       this.health > 25 ? '#ffaa00' : '#ff5555';
        }
    }

    gameOver() {
        this.gameActive = false;
        this.stopAutoShoot();
        const overlay = document.getElementById('start-overlay');
        if (overlay) {
            overlay.style.display = 'flex';
            overlay.querySelector('h2').innerHTML = '<i class="fas fa-skull-crossbones"></i> MISSION FAILED';
            overlay.querySelector('p').textContent = `Final Score: ${this.score}`;
            document.getElementById('start-game').innerHTML = '<i class="fas fa-redo"></i> RETRY MISSION';
            document.getElementById('overlay-highscore').textContent = this.highScore;
        }
    }

    restartGame() {
        this.gameActive = false;
        this.stopAutoShoot();
        const overlay = document.getElementById('start-overlay');
        if (overlay) {
            overlay.style.display = 'flex';
            overlay.querySelector('h2').innerHTML = '<i class="fas fa-fighter-jet"></i> AIR FORCE';
            overlay.querySelector('p').textContent = 'Destroy enemy ships and survive as long as possible!';
            document.getElementById('start-game').innerHTML = '<i class="fas fa-play"></i> START MISSION';
        }
    }
}

// ============================================
// MATH CHALLENGE GAME
// ============================================
class MathChallengeGame {
    constructor() {
        this.score = 0;
        this.correct = 0;
        this.wrong = 0;
        this.combo = 0;
        this.timeLeft = 60;
        this.gameActive = false;
        this.currentProblem = null;
        this.timer = null;
    }

    init() {
        console.log('🧮 Initializing Math Challenge...');
        this.generateProblem();
        this.setupEventListeners();
        this.updateUI();
    }

    setupEventListeners() {
        document.getElementById('start-math').addEventListener('click', () => {
            this.startGame();
        });

        document.getElementById('restart-math').addEventListener('click', () => {
            this.restartGame();
        });
    }

    generateProblem() {
        const operations = ['+', '-', '×', '÷'];
        const operation = operations[Math.floor(Math.random() * operations.length)];
        
        let num1, num2, answer;
        
        // Generate numbers based on operation
        switch(operation) {
            case '+':
                num1 = Math.floor(Math.random() * 50) + 1;
                num2 = Math.floor(Math.random() * 50) + 1;
                answer = num1 + num2;
                break;
            case '-':
                num1 = Math.floor(Math.random() * 100) + 1;
                num2 = Math.floor(Math.random() * num1) + 1;
                answer = num1 - num2;
                break;
            case '×':
                num1 = Math.floor(Math.random() * 12) + 1;
                num2 = Math.floor(Math.random() * 12) + 1;
                answer = num1 * num2;
                break;
            case '÷':
                num2 = Math.floor(Math.random() * 10) + 1;
                answer = Math.floor(Math.random() * 12) + 1;
                num1 = num2 * answer;
                break;
        }
        
        this.currentProblem = {
            num1,
            num2,
            operation,
            answer,
            options: this.generateOptions(answer)
        };
        
        this.displayProblem();
    }

    generateOptions(correctAnswer) {
        const options = [correctAnswer];
        
        while (options.length < 4) {
            let wrongAnswer;
            if (Math.random() > 0.5) {
                wrongAnswer = correctAnswer + Math.floor(Math.random() * 10) - 5;
            } else {
                wrongAnswer = correctAnswer + (Math.floor(Math.random() * 3) + 1) * 10;
            }
            
            if (wrongAnswer > 0 && wrongAnswer !== correctAnswer && !options.includes(wrongAnswer)) {
                options.push(wrongAnswer);
            }
        }
        
        return options.sort(() => Math.random() - 0.5);
    }

    displayProblem() {
        document.getElementById('num1').textContent = this.currentProblem.num1;
        document.getElementById('operator').textContent = this.currentProblem.operation;
        document.getElementById('num2').textContent = this.currentProblem.num2;
        
        const optionsContainer = document.getElementById('math-options');
        optionsContainer.innerHTML = '';
        
        this.currentProblem.options.forEach(option => {
            const button = document.createElement('button');
            button.className = 'option-btn';
            button.textContent = option;
            button.addEventListener('click', () => this.checkAnswer(option));
            optionsContainer.appendChild(button);
        });
    }

    startGame() {
        if (this.gameActive) return;
        
        this.resetGame();
        this.gameActive = true;
        this.startTimer();
        this.generateProblem();
        
        document.getElementById('start-math').style.display = 'none';
    }

    startTimer() {
        if (this.timer) {
            clearInterval(this.timer);
        }
        
        this.timer = setInterval(() => {
            if (!this.gameActive) return;
            
            this.timeLeft--;
            const percentage = (this.timeLeft / 60) * 100;
            document.getElementById('timer-bar').style.width = `${percentage}%`;
            document.getElementById('timer-value').textContent = `${this.timeLeft}s`;
            
            // Change color based on time
            if (this.timeLeft <= 10) {
                document.getElementById('timer-bar').style.background = 'linear-gradient(90deg, #FF9800, #F44336)';
            } else if (this.timeLeft <= 30) {
                document.getElementById('timer-bar').style.background = 'linear-gradient(90deg, #FFEB3B, #FF9800)';
            }
            
            if (this.timeLeft <= 0) {
                this.gameOver();
            }
        }, 1000);
    }

    checkAnswer(selectedAnswer) {
        if (!this.gameActive) return;
        
        const isCorrect = parseInt(selectedAnswer) === this.currentProblem.answer;
        const buttons = document.querySelectorAll('#math-options .option-btn');
        
        buttons.forEach(btn => btn.disabled = true);
        
        if (isCorrect) {
            this.correct++;
            this.combo++;
            const points = 10 + (this.combo * 2);
            this.score += points;
            
            // Add time bonus for combos
            if (this.combo >= 3) {
                this.timeLeft += 2;
                if (this.timeLeft > 60) this.timeLeft = 60;
            }
            
            buttons.forEach(btn => {
                if (parseInt(btn.textContent) === this.currentProblem.answer) {
                    btn.classList.add('correct');
                }
            });
        } else {
            this.wrong++;
            this.combo = 0;
            
            buttons.forEach(btn => {
                if (parseInt(btn.textContent) === this.currentProblem.answer) {
                    btn.classList.add('correct');
                } else if (parseInt(btn.textContent) === parseInt(selectedAnswer)) {
                    btn.classList.add('wrong');
                }
            });
        }
        
        this.updateUI();
        
        // Next problem after delay
        setTimeout(() => {
            if (this.gameActive) {
                this.generateProblem();
                buttons.forEach(btn => {
                    btn.disabled = false;
                    btn.classList.remove('correct', 'wrong');
                });
            }
        }, 1500);
    }

    gameOver() {
        this.gameActive = false;
        if (this.timer) {
            clearInterval(this.timer);
        }
        
        setTimeout(() => {
            alert(`⏰ Time's Up!\n\nScore: ${this.score}\nCorrect: ${this.correct}\nWrong: ${this.wrong}\nAccuracy: ${((this.correct/(this.correct+this.wrong))*100).toFixed(1)}%`);
            document.getElementById('start-math').style.display = 'block';
        }, 500);
    }

    updateUI() {
        document.getElementById('math-score').textContent = this.score;
        document.getElementById('math-correct').textContent = this.correct;
        document.getElementById('math-wrong').textContent = this.wrong;
        document.getElementById('math-combo').textContent = this.combo;
    }

    resetGame() {
        this.score = 0;
        this.correct = 0;
        this.wrong = 0;
        this.combo = 0;
        this.timeLeft = 60;
        this.gameActive = false;
        
        if (this.timer) {
            clearInterval(this.timer);
        }
        
        document.getElementById('timer-bar').style.width = '100%';
        document.getElementById('timer-bar').style.background = 'linear-gradient(90deg, #36d1dc, #6c63ff)';
        document.getElementById('timer-value').textContent = '60s';
    }

    restartGame() {
        this.resetGame();
        this.startGame();
    }
}

// ============================================
// INITIALIZATION
// ============================================

// Initialize Game Manager when page loads
document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Hox Games Enhanced Loading...');
    
    // Create global game manager instance
    window.gameManager = new GameManager();
    window.gameManager.init();
    
    // Add emergency fallback for loading
    setTimeout(() => {
        const loading = document.getElementById('loading');
        if (loading && loading.style.display !== 'none') {
            console.warn('⚠️ Emergency: Force showing games');
            loading.style.display = 'none';
            document.querySelector('.games-grid').style.display = 'grid';
            document.querySelector('.footer').style.display = 'block';
        }
    }, 5000);
});

// Handle window resize for canvas games
window.addEventListener('resize', () => {
    if (window.gameManager && window.gameManager.currentGame === 'airforce') {
        const airforceGame = document.querySelector('#airforce-container');
        if (airforceGame && airforceGame.style.display === 'block') {
            // Canvas will be resized on next game loop
            const game = new AirForceGame();
            game.canvas.width = game.canvas.clientWidth;
        }
    }
});
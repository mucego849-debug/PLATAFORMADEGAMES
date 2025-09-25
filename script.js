// Desenha o boneco da forca no canvas conforme o estágio (erros)
function drawHangmanCanvas(stage, ctx) {
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    ctx.strokeStyle = '#222';
    ctx.lineWidth = 6;
    // Forca maior
    ctx.beginPath();
    ctx.moveTo(90, 600); ctx.lineTo(450, 600); // base
    ctx.moveTo(170, 600); ctx.lineTo(170, 140); // poste
    ctx.lineTo(400, 140); // topo
    ctx.lineTo(400, 220); // corda
    ctx.stroke();
    // Desenho do boneco maior
    // Ordem: 1-cabeça, 2-corpo, 3-braço direito, 4-braço esquerdo, 5-perna esquerda, 6-perna direita
    if (stage === 0) return;
    // 1º erro: cabeça
    ctx.beginPath();
    ctx.arc(400, 260, 48, 0, Math.PI * 2);
    ctx.stroke();
    if (stage === 1) return;
    // 2º erro: corpo
    ctx.beginPath();
    ctx.moveTo(400, 308); ctx.lineTo(400, 480);
    ctx.stroke();
    if (stage === 2) return;
    // 3º erro: braço direito
    ctx.beginPath();
    ctx.moveTo(400, 340); ctx.lineTo(470, 400);
    ctx.stroke();
    if (stage === 3) return;
    // 4º erro: braço esquerdo
    ctx.beginPath();
    ctx.moveTo(400, 340); ctx.lineTo(330, 400);
    ctx.stroke();
    if (stage === 4) return;
    // 5º erro: perna esquerda
    ctx.beginPath();
    ctx.moveTo(400, 480); ctx.lineTo(355, 570);
    ctx.stroke();
    if (stage === 5) return;
    // 6º erro: perna direita
    ctx.beginPath();
    ctx.moveTo(400, 480); ctx.lineTo(445, 570);
    ctx.stroke();
    return;
}
        document.addEventListener('DOMContentLoaded', function() {
    // Overlay de mensagem ao abrir jogo
    const gameOverlay = document.getElementById('game-overlay');
    // Lógica da capa inicial
    const coverScreen = document.getElementById('cover-screen');
    const enterBtn = document.getElementById('enter-btn');
    const mainSwitchContainer = document.getElementById('main-switch-container');
    if (coverScreen && enterBtn && mainSwitchContainer) {
        enterBtn.addEventListener('click', function() {
            coverScreen.style.display = 'none';
            mainSwitchContainer.style.display = '';
        });
    }
            const homeButton = document.getElementById('home-button');
            const gamesContainer = document.getElementById('games-container');
            const gameItems = document.querySelectorAll('.game-item');
            const gameScreens = document.querySelectorAll('.game-screen');
            const messageBox = document.getElementById('message-box');
            
            // Variáveis de estado do Jogo da Velha, agora no escopo principal do script
            let tictactoeMode = null;
            let tictactoeDifficulty = null;
            
            function showMessage(text) {
                messageBox.textContent = text;
                messageBox.classList.add('active');
                setTimeout(() => {
                    messageBox.classList.remove('active');
                }, 1500);
            }

            // Função para mostrar a tela inicial, escondendo todos os jogos
            function showMainScreen() {
                gameScreens.forEach(screen => {
                    screen.style.display = 'none';
                });
                gamesContainer.style.display = 'block';
                // Mostra header e nav ao voltar para tela principal
                const header = document.getElementById('main-header');
                const navMenu = document.getElementById('main-nav-menu');
                if (header) header.style.display = '';
                if (navMenu) navMenu.style.display = '';
            }

            // Função para mostrar um jogo específico, escondendo a tela inicial
            function showGameScreen(gameId) {
                showMainScreen(); // Esconde tudo primeiro
                gamesContainer.style.display = 'none'; // Esconde o container principal
                const screenToShow = document.getElementById(gameId);
                // Esconde header e nav em todos os jogos
                const header = document.getElementById('main-header');
                const navMenu = document.getElementById('main-nav-menu');
                if (header) header.style.display = 'none';
                if (navMenu) navMenu.style.display = 'none';
                if (screenToShow) {
                    screenToShow.style.display = 'flex';
                }
            }

            // Event listener para o botão Home
            homeButton.addEventListener('click', showMainScreen);

            // Event listeners para lançar os jogos
            gameItems.forEach(item => {
                item.addEventListener('click', () => {
                    const gameId = item.getAttribute('data-game');
                    if (gameOverlay) {
                        gameOverlay.style.display = 'flex';
                        setTimeout(() => {
                            gameOverlay.style.display = 'none';
                            showGameScreen(gameId);
                            // Inicia o jogo correspondente
                            switch(gameId) {
                                case 'hangman-game':
                                    initHangman();
                                    break;
                                case 'tictactoe-game':
                                    initTicTacToe();
                                    break;
                                case 'memory-game':
                                    initMemoryGame();
                                    break;
                                case 'ball-runner-game':
                                    initBallRunnerGame();
                                    break;
                                case 'quiz-game':
                                    initQuiz();
                                    break;
                                case 'typing-game':
                                    initTypingGame();
                                    break;
                            }
                        }, 3000);
                    } else {
                        showGameScreen(gameId);
                        // Inicia o jogo correspondente
                        switch(gameId) {
                            case 'hangman-game':
                                initHangman();
                                break;
                            case 'tictactoe-game':
                                initTicTacToe();
                                break;
                            case 'memory-game':
                                initMemoryGame();
                                break;
                            case 'ball-runner-game':
                                initBallRunnerGame();
                                break;
                            case 'quiz-game':
                                initQuiz();
                                break;
                            case 'typing-game':
                                initTypingGame();
                                break;
                        }
                    }
                });
            });

            // Lógica do Jogo da Forca
            function initHangman() {
                const words = [
                    "programação", "desenvolvimento", "computador", "inteligência", "internet", "coração", "ação", "pão", "maçã", "órgão", "campeão", "país", "fácil", "difícil", "café", "avô", "avó", "júri", "ônibus", "saída"
                ];
                const hangmanDisplay = document.querySelector("#hangman-game .hangman-display");
                const resultMessage = document.querySelector("#hangman-game .result-message");
                const keyboard = document.querySelector("#hangman-game .keyboard");
                const hangmanFigure = document.querySelector("#hangman-game .hangman-figure");
                const hangmanCanvas = document.getElementById("hangman-canvas");
                let hangmanCtx = null;
                if (hangmanCanvas) {
                    hangmanCtx = hangmanCanvas.getContext('2d');
                }
                const startScreen = document.getElementById("hangman-start-screen");
                const startBtn = document.getElementById("hangman-start-btn");
                const restartBtn = document.getElementById("hangman-restart-btn");

                let word, guessedLetters, wrongGuesses;
                const maxWrongGuesses = 6;
                const hangmanSteps = [
                    `
      +---------+
      |         |
                |
                |
                |
                |
    =============`,
                    `
      +---------+
      |         |
      O         |
                |
                |
                |
    =============`,
                    `
      +---------+
      |         | 
      O         |
      |         |
                |
                |
    =============`,
                    `
      +---------+
      |         |
      O         |
    --|         |
                |
                |
    =============`,
                    `
      +---------+
      |         |
      O         |
    --|--       |
                |
                |
    =============`,
                    `
      +---------+
      |         |
      O         |
    --|--       |
     _|         |
                |
    =============`,
                    `
      +---------+
      |         |
      O         |
    --|--       |
     _|_        |
                |
    =============`
                ];

                function renderGame() {
                    let displayWord = word.split('').map(letter => guessedLetters.has(letter) ? letter : '_').join(' ');
                    hangmanDisplay.textContent = displayWord;
                    // Se existir canvas, desenha nele, senão usa texto
                    if (hangmanCtx) {
                        drawHangmanCanvas(wrongGuesses, hangmanCtx);
                        hangmanFigure.textContent = '';
                    } else {
                        hangmanFigure.textContent = hangmanSteps[wrongGuesses];
                    }
                    keyboard.innerHTML = '';
                    // Teclado: 6 colunas x 4 linhas
                    const allLetters = [
                                    'A', 'B', 'C', 'D', 'E', 'F',
                                    'G', 'H', 'I', 'J', 'K', 'L',
                                    'M', 'N', 'O', 'P', 'Q', 'R',                                                                                                                                                                               
                                    'S', 'T', 'U', 'V', 'W', 'X',
                                    'Y', 'Z', '', '', '', ''
                    ];
                                const keyboardRows = [];
                                for (let i = 0; i < 5; i++) {
                                    keyboardRows.push(allLetters.slice(i * 6, (i + 1) * 6));
                    }
                    keyboardRows.forEach(row => {
                        row.forEach(letter => {
                            if (letter === '') {
                                const empty = document.createElement('span');
                                empty.style.display = 'inline-block';
                                empty.style.width = '100%';
                                empty.style.height = '48px';
                                empty.style.margin = '2px';
                                keyboard.appendChild(empty);
                                return;
                            }
                            const button = document.createElement('button');
                            button.textContent = letter;
                            button.disabled = guessedLetters.has(letter.toLowerCase());
                            // Removido: estilos de tamanho inline para usar apenas o CSS
                            button.addEventListener('click', () => handleGuess(letter.toLowerCase()));
                            keyboard.appendChild(button);
                        });
                    });
                }

                function handleGuess(letter) {
                    if (guessedLetters.has(letter)) return;
                    guessedLetters.add(letter);

                    if (word.includes(letter)) {
                        let isWinner = word.split('').every(l => guessedLetters.has(l));
                        if (isWinner) {
                            resultMessage.textContent = "Parabéns, você venceu!";
                            keyboard.querySelectorAll('button').forEach(btn => btn.disabled = true);
                            restartBtn.style.display = "block";
                        }
                    } else {
                        wrongGuesses++;
                        if (wrongGuesses >= maxWrongGuesses) {
                            resultMessage.textContent = `Você perdeu! A palavra era: ${word}`;
                            keyboard.querySelectorAll('button').forEach(btn => btn.disabled = true);
                            restartBtn.style.display = "block";
                        }
                    }
                    renderGame();
                }

                function startGame() {
                    startScreen.style.display = "none";
                    restartBtn.style.display = "none";
                    resultMessage.textContent = "";
                    word = words[Math.floor(Math.random() * words.length)];
                    guessedLetters = new Set();
                    wrongGuesses = 0;
                    renderGame();
                }

                startBtn.onclick = startGame;
                restartBtn.onclick = startGame;

                // Show start screen when entering the game
                startScreen.style.display = "flex";
                restartBtn.style.display = "none";
                resultMessage.textContent = "";
            }

            // Lógica do Jogo da Velha
            function initTicTacToe() {
                const startScreen = document.getElementById('tictactoe-start-screen');
                const startBtn = document.getElementById('tictactoe-start-btn');
                const modeSelection = document.getElementById('tictactoe-mode-selection');
                const difficultySelection = document.getElementById('tictactoe-difficulty-selection');
                const board = document.querySelector('#tictactoe-game .board');
                const cells = document.querySelectorAll('#tictactoe-game .cell');
                const statusDisplay = document.querySelector('#tictactoe-game .status');
                const resetButton = document.querySelector('#tictactoe-game .reset-btn');
                const playerVsCpuBtn = document.getElementById('player-vs-cpu');

                // Mostra tela inicial ao entrar
                if (startScreen) startScreen.style.display = 'flex';
                modeSelection.style.display = 'none';
                difficultySelection.style.display = 'none';
                board.style.display = 'none';
                statusDisplay.style.display = 'none';
                resetButton.style.display = 'none';

                if (startBtn) {
                    startBtn.onclick = function() {
                        startScreen.style.display = 'none';
                        modeSelection.style.display = 'flex';
                    };
                }

                // Adiciona listeners para os botões de modo
                document.querySelectorAll('#tictactoe-mode-selection button').forEach(button => {
                    button.addEventListener('click', (e) => {
                        tictactoeMode = e.target.id === 'player-vs-player' ? 'pvp' : 'pvc';
                        if (tictactoeMode === 'pvp') {
                            startGame();
                        } else {
                            modeSelection.style.display = 'none';
                            difficultySelection.style.display = 'flex';
                        }
                    });
                });

                // Adiciona listeners para os botões de dificuldade
                document.querySelectorAll('#tictactoe-difficulty-selection button').forEach(button => {
                    button.addEventListener('click', (e) => {
                        tictactoeDifficulty = e.target.dataset.difficulty;
                        startGame();
                    });
                });

                // Listener para o botão de reiniciar
                resetButton.addEventListener('click', startGame);

                let gameActive = true;
                let currentPlayer = 'X';
                let gameState = ["", "", "", "", "", "", "", "", ""];

                const winningConditions = [
                    [0, 1, 2], [3, 4, 5], [6, 7, 8],
                    [0, 3, 6], [1, 4, 7], [2, 5, 8],
                    [0, 4, 8], [2, 4, 6]
                ];

                function startGame() {
                    modeSelection.style.display = 'none';
                    difficultySelection.style.display = 'none';
                    board.style.display = 'grid';
                    statusDisplay.style.display = 'block';
                    resetButton.style.display = 'block';
                    
                    cells.forEach(cell => {
                        cell.textContent = "";
                        cell.classList.remove('x', 'o');
                        cell.addEventListener('click', handleCellClick, { once: true });
                    });
                    gameState = ["", "", "", "", "", "", "", "", ""];
                    gameActive = true;
                    currentPlayer = 'X';
                    statusDisplay.textContent = `Vez do ${currentPlayer}`;

                    // Se for modo CPU, e a CPU for a primeira, faz a jogada inicial
                    if (tictactoeMode === 'pvc' && currentPlayer === 'O') {
                      setTimeout(cpuMove, 500);
                    }
                }

                function handleCellPlayed(clickedCell, clickedCellIndex) {
                    gameState[clickedCellIndex] = currentPlayer;
                    clickedCell.textContent = currentPlayer;
                    clickedCell.classList.add(currentPlayer.toLowerCase());
                }
                
                function handlePlayerChange() {
                    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
                    statusDisplay.textContent = `Vez do ${currentPlayer}`;
                    if (tictactoeMode === 'pvc' && currentPlayer === 'O' && gameActive) {
                        setTimeout(cpuMove, 500);
                    }
                }

                function handleResultValidation() {
                    let roundWon = false;
                    for (let i = 0; i < winningConditions.length; i++) {
                        const winCondition = winningConditions[i];
                        let a = gameState[winCondition[0]];
                        let b = gameState[winCondition[1]];
                        let c = gameState[winCondition[2]];
                        if (a === '' || b === '' || c === '') continue;
                        if (a === b && b === c) {
                            roundWon = true;
                            break;
                        }
                    }

                    if (roundWon) {
                        statusDisplay.textContent = `Jogador ${currentPlayer} Venceu!`;
                        gameActive = false;
                        return;
                    }

                    let roundDraw = !gameState.includes("");
                    if (roundDraw) {
                        statusDisplay.textContent = `Empate!`;
                        gameActive = false;
                        return;
                    }
                    
                    handlePlayerChange();
                }

                function handleCellClick(e) {
                    const clickedCell = e.target;
                    const clickedCellIndex = parseInt(clickedCell.getAttribute('data-cell-index'));

                    if (gameState[clickedCellIndex] !== "" || !gameActive) {
                        return;
                    }
                    handleCellPlayed(clickedCell, clickedCellIndex);
                    handleResultValidation();
                }

                function cpuMove() {
                    let bestMove;
                    if (tictactoeDifficulty === 'easy') {
                        bestMove = findRandomMove();
                    } else if (tictactoeDifficulty === 'medium') {
                        bestMove = findBestMove(true) || findBestMove(false) || findRandomMove();
                    } else if (tictactoeDifficulty === 'hard') {
                        bestMove = minimax(gameState, 'O').index;
                    }

                    if (bestMove !== undefined) {
                        const cell = cells[bestMove];
                        handleCellPlayed(cell, bestMove);
                        handleResultValidation();
                    }
                }

                function findRandomMove() {
                    const availableCells = gameState.map((cell, index) => cell === '' ? index : null).filter(val => val !== null);
                    return availableCells[Math.floor(Math.random() * availableCells.length)];
                }

                function findBestMove(isWinningMove) {
                    const player = isWinningMove ? 'O' : 'X';
                    for (let i = 0; i < winningConditions.length; i++) {
                        const [a, b, c] = winningConditions[i];
                        const line = [gameState[a], gameState[b], gameState[c]];
                        if (line.filter(cell => cell === player).length === 2 && line.includes('')) {
                            return [a, b, c][line.indexOf('')];
                        }
                    }
                    return null;
                }

                function minimax(newBoard, player) {
                    const availSpots = newBoard.map((cell, index) => cell === '' ? index : null).filter(val => val !== null);

                    if (checkWin(newBoard, 'X')) {
                        return { score: -10 };
                    } else if (checkWin(newBoard, 'O')) {
                        return { score: 10 };
                    } else if (availSpots.length === 0) {
                        return { score: 0 };
                    }

                    const moves = [];
                    for (let i = 0; i < availSpots.length; i++) {
                        const move = {};
                        move.index = availSpots[i];
                        newBoard[availSpots[i]] = player;

                        if (player === 'O') {
                            const result = minimax(newBoard, 'X');
                            move.score = result.score;
                        } else {
                            const result = minimax(newBoard, 'O');
                            move.score = result.score;
                        }

                        newBoard[availSpots[i]] = '';
                        moves.push(move);
                    }

                    let bestMove;
                    if (player === 'O') {
                        let bestScore = -Infinity;
                        for (let i = 0; i < moves.length; i++) {
                            if (moves[i].score > bestScore) {
                                bestScore = moves[i].score;
                                bestMove = i;
                            }
                        }
                    } else {
                        let bestScore = Infinity;
                        for (let i = 0; i < moves.length; i++) {
                            if (moves[i].score < bestScore) {
                                bestScore = moves[i].score;
                                bestMove = i;
                            }
                        }
                    }
                    return moves[bestMove];
                }

                function checkWin(board, player) {
                    return winningConditions.some(condition => {
                        return condition.every(index => {
                            return board[index] === player;
                        });
                    });
                }
            }

            // Lógica do Jogo da Memória
            function initMemoryGame() {
                const grid = document.getElementById("memory-grid");
                const startScreen = document.getElementById("memory-start-screen");
                const startBtn = document.getElementById("memory-start-btn");
                const timerBox = document.getElementById("memory-timer");
                const timerValue = document.getElementById("memory-timer-value");
                const replayBtn = document.getElementById("memory-replay-btn");
                // 24 pares (48 cartas) - tema verão
                const emojis = [
                    '🍉','🍓','🥭','🍌','🍎','🍒','🍋','🍍','🥥','🍇','🍑','🍧',
                    '🍦','🍈','🍨','🍏','🍻','🍺','🏄‍♂️','🏊‍♀️','🌞','🌴','🕶️','👒'
                ];
                let cardsArray = [];
                let firstCard = null;
                let secondCard = null;
                let lockBoard = false;
                let memoryTimer = null;
                let memoryTime = 0;

                function createBoard() {
                    grid.innerHTML = '';
                    cardsArray.forEach((emoji, index) => {
                        const card = document.createElement('div');
                        card.classList.add('card');
                        card.setAttribute('data-index', index);
                        card.innerHTML = `
                            <div class="front" style="background:#fff; color:#222; border-radius:8px; display:flex; align-items:center; justify-content:center; width:100%; height:100%; font-size:3.2rem; box-shadow:0 2px 8px rgba(0,0,0,0.13);">${emoji}</div>
                            <div class="back" style="background:#fff; color:#222; border-radius:8px; display:flex; align-items:center; justify-content:center; width:100%; height:100%; font-size:3.2rem; box-shadow:0 2px 8px rgba(0,0,0,0.13);">?</div>
                        `;
                        card.addEventListener('click', flipCard);
                        grid.appendChild(card);
                    });
                }

                function flipCard() {
                    if (lockBoard) return;
                    if (this === firstCard) return;

                    this.classList.add('flipped');

                    if (!firstCard) {
                        firstCard = this;
                        return;
                    }

                    secondCard = this;
                    lockBoard = true;
                    checkForMatch();
                }

                function checkForMatch() {
                    const isMatch = firstCard.querySelector('.front').textContent === secondCard.querySelector('.front').textContent;
                    isMatch ? disableCards() : unflipCards();
                }

                function disableCards() {
                    firstCard.removeEventListener('click', flipCard);
                    secondCard.removeEventListener('click', flipCard);
                    firstCard.classList.add('matched');
                    secondCard.classList.add('matched');
                    resetBoard();
                }

                function unflipCards() {
                    setTimeout(() => {
                        firstCard.classList.remove('flipped');
                        secondCard.classList.remove('flipped');
                        resetBoard();
                    }, 1000);
                }

                function resetBoard() {
                    [firstCard, secondCard, lockBoard] = [null, null, false];
                }

                function startGame() {
                    startScreen.style.display = "none";
                    replayBtn.style.display = 'block';
                    cardsArray = [...emojis, ...emojis].sort(() => 0.5 - Math.random());
                    createBoard();
                    memoryTime = 0;
                    timerValue.textContent = memoryTime;
                    if (timerBox) timerBox.style.display = 'block';
                    if (memoryTimer) clearInterval(memoryTimer);
                    memoryTimer = setInterval(() => {
                        memoryTime++;
                        timerValue.textContent = memoryTime;
                    }, 1000);
                }

                function replayGame() {
                    // Reinicia o jogo da memória
                    if (memoryTimer) clearInterval(memoryTimer);
                    memoryTime = 0;
                    timerValue.textContent = memoryTime;
                    cardsArray = [...emojis, ...emojis].sort(() => 0.5 - Math.random());
                    createBoard();
                    if (timerBox) timerBox.style.display = 'block';
                    replayBtn.style.display = 'block';
                    startScreen.style.display = 'none';
                    memoryTimer = setInterval(() => {
                        memoryTime++;
                        timerValue.textContent = memoryTime;
                    }, 1000);
                }

                startBtn.onclick = startGame;
                if (replayBtn) replayBtn.onclick = replayGame;

                // Show start screen when entering the game
                startScreen.style.display = "flex";
                if (replayBtn) replayBtn.style.display = 'none';
            }

            // Lógica do Ball Runner
            function initBallRunnerGame() {
                let spacePressed = false;
                // Funções nomeadas para listeners
                function spaceDownHandler(e) {
                    if (e.code === 'Space') {
                        spacePressed = true;
                        if (isPlaying) jump();
                    }
                }
                function spaceUpHandler(e) {
                    if (e.code === 'Space') {
                        spacePressed = false;
                    }
                }

                // Lista de imagens da pasta cenarios ball runner
                const scenarioImageNames = [
                    '1.jpg', '2.jpg', '3.jpg', '4.jpg', '5.jpg', '6.jpg', '7.jpg', '8.jpg', '9.jpg', '10.jpg', '11.jpg'
                ];
                // Pré-carregamento das imagens
                const scenarioImages = scenarioImageNames.map(name => {
                    const img = new window.Image();
                    img.src = `cenarios ball runner/${name}`;
                    return img;
                });

                // Função para aguardar todas as imagens carregarem
                function preloadScenarioImages(callback) {
                    let loadedCount = 0;
                    scenarioImages.forEach(img => {
                        if (img.complete && img.naturalWidth > 0) {
                            loadedCount++;
                        } else {
                            img.onload = () => {
                                loadedCount++;
                                if (loadedCount === scenarioImages.length) {
                                    callback();
                                }
                            };
                            img.onerror = () => {
                                loadedCount++;
                                if (loadedCount === scenarioImages.length) {
                                    callback();
                                }
                            };
                        }
                    });
                    // Caso todas já estejam carregadas
                    if (loadedCount === scenarioImages.length) {
                        callback();
                    }
                }
                // Lista embaralhada de índices das imagens para evitar repetição
                let shuffledIndices = [];
                let shuffledPointer = 0;
                function shuffleIndices() {
                    shuffledIndices = Array.from({length: scenarioImages.length}, (_, i) => i);
                    for (let i = shuffledIndices.length - 1; i > 0; i--) {
                        const j = Math.floor(Math.random() * (i + 1));
                        [shuffledIndices[i], shuffledIndices[j]] = [shuffledIndices[j], shuffledIndices[i]];
                    }
                    shuffledPointer = 0;
                }
                // Embaralha ao iniciar o jogo
                shuffleIndices();
        
                let obstacleSpeed = 4.5; // velocidade inicial aumentada
                // Emojis de objetos espaciais
                const spaceObjects = [
                    '🛸', // nave alien
                    '🪐', // planeta
                    '☀️', // sol
                    '🚀', // foguete
                    '🌙', // lua
                    '☄️', // meteoro
                    '🌑', // planeta escuro
                    '⭐', // estrela
                    '👽', // alien
                    '🌟', // estrela brilhante
                ];
                // Estrelas do céu
                const STAR_COUNT = 80;
                let stars = [];
                const canvas = document.getElementById('game-canvas');
                const ctx = canvas.getContext('2d');
                const scoreDisplay = document.querySelector('#ball-runner-game .score-display');
                const startButton = document.querySelector('#ball-runner-game .start-button');
                const instructions = document.querySelector('#ball-runner-game .instructions');
                const ballSelector = document.querySelector('.ball-selector');
                const ballSoccerBtn = document.getElementById('ball-soccer');
                const ballBasketballBtn = document.getElementById('ball-basketball');
                const ballVolleyballBtn = document.getElementById('ball-volleyball');
                // Deixa o texto de pontos branco
                scoreDisplay.style.color = '#fff';

                function initStars() {
                    stars = [];
                    for (let i = 0; i < STAR_COUNT; i++) {
                        stars.push({
                            x: Math.random() * canvas.width,
                            y: Math.random() * canvas.height,
                            radius: Math.random() * 1.5 + 0.5,
                            speed: Math.random() * 0.8 + 0.2
                        });
                    }
                }

                function drawStars() {
                    ctx.save();
                    ctx.globalAlpha = 0.85;
                    ctx.fillStyle = '#fff';
                    stars.forEach(star => {
                        ctx.beginPath();
                        ctx.arc(star.x, star.y, star.radius, 0, 2 * Math.PI);
                        ctx.fill();
                    });
                    ctx.restore();
                }

                function updateStars() {
                    stars.forEach(star => {
                        star.x -= star.speed;
                        if (star.x < 0) {
                            star.x = canvas.width;
                            star.y = Math.random() * canvas.height;
                            star.radius = Math.random() * 1.5 + 0.5;
                            star.speed = Math.random() * 0.8 + 0.2;
                        }
                    });
                }
                let score = 0;
                let isPlaying = false;
                let ball = { x: 50, y: 0, radius: 28, yVelocity: 0, onGround: true, rotation: 0 };
                let obstacles = [];
                let gameLoop;
                
                // Variáveis para a imagem da bola
                const ballImage = new Image();
                let imageLoaded = false;
                const ballImages = {
                    soccer: 'https://i.imgur.com/b64JvEF.png',
                    basketball: 'https://i.imgur.com/cVqECys.png',
                    volleyball: 'https://i.imgur.com/xXHp1Nh.png'
                };
                let currentBallType = 'soccer';

                ballImage.onload = () => {
                    imageLoaded = true;
                };

                function loadBallImage(type) {
                    currentBallType = type;
                    ballImage.src = ballImages[type];
                    updateActiveBallButton();
                }
                
                function updateActiveBallButton() {
                    document.querySelectorAll('.ball-selector button').forEach(btn => {
                        btn.classList.remove('active');
                    });
                    document.getElementById(`ball-${currentBallType}`).classList.add('active');
                }

                // Ajuste de altura do chão para evitar pulos no chão
                const groundHeight = 10;

                function drawGround() {
                    ctx.fillStyle = '#888';
                    ctx.fillRect(0, canvas.height - groundHeight, canvas.width, groundHeight);
                }

                // Redimensiona o canvas para caber na tela
                function resizeCanvas() {
                    const gameContainer = document.querySelector('#ball-runner-game .game-content');
                    canvas.width = gameContainer.clientWidth;
                    canvas.height = gameContainer.clientHeight;
                    ball.y = canvas.height - ball.radius - groundHeight; // Reposiciona a bola
                    initStars();
                }
                resizeCanvas();
                window.addEventListener('resize', resizeCanvas);

                function drawBall() {
                    if (imageLoaded) {
                        ctx.save();
                        ctx.translate(ball.x, ball.y);
                        ctx.rotate(ball.rotation);
                        const size = ball.radius * 2;
                        ctx.drawImage(ballImage, -ball.radius, -ball.radius, size, size);
                        ctx.restore();
                    }
                }

                function drawObstacles() {
                    obstacles.forEach(obs => {
                        ctx.font = '48px Arial';
                        ctx.textAlign = 'center';
                        ctx.textBaseline = 'middle';
                        ctx.save();
                        ctx.globalAlpha = 0.95;
                        ctx.fillText(obs.emoji || '🪐', obs.x + (obs.width/2), obs.y + (obs.height/2));
                        ctx.restore();
                    });
                }
                 const OBSTACLE_MIN_DISTANCE = 220; // Aumente esse valor para mais distância
                function updateGame() {
                    if (!isPlaying) return;

                    // Movimento da bola (gravidade)
                    if (spacePressed) {
                        ball.yVelocity += 0.5;
                    } else {
                        ball.yVelocity += 1.5;
                    }
                    ball.y += ball.yVelocity;
                    ball.rotation += 0.05; // Rotação da bola

                    if (ball.y >= canvas.height - ball.radius - groundHeight) {
                        ball.y = canvas.height - ball.radius - groundHeight;
                        ball.yVelocity = 0;
                        ball.onGround = true;
                    }

                    // Aumenta velocidade conforme a pontuação
                    obstacleSpeed = 4.5 + Math.min(score / 100, 11); // velocidade máxima 15.5
                    // Movimento dos obstáculos
                    obstacles.forEach(obs => obs.x -= obstacleSpeed);

                    // Adicionar novos obstáculos
                  // Adicionar novos obstáculos (voadores e de chão)
if (
    Math.random() < 0.015 &&
    obstacles.length < 3 &&
    (
        obstacles.length === 0 ||
        (canvas.width - (obstacles[obstacles.length - 1].x + obstacles[obstacles.length - 1].width)) > OBSTACLE_MIN_DISTANCE
    )
) {
    const objIndex = Math.floor(Math.random() * spaceObjects.length);
    const isFlying = Math.random() < 0.5;
    let obstacleY;
    if (isFlying) {
        const minY = canvas.height * 0.33;
        const maxY = canvas.height - groundHeight - 56 - canvas.height * 0.33;
        obstacleY = minY + Math.random() * (maxY - minY);
    } else {
        obstacleY = canvas.height - groundHeight - 56;
    }
    obstacles.push({
        x: canvas.width,
        y: obstacleY,
        width: 56,
        height: 56,
        emoji: spaceObjects[objIndex]
    });
}
                    // Remover obstáculos que saíram da tela e atualizar a pontuação
                    obstacles = obstacles.filter(obs => {
                        if (obs.x + obs.width < 0) {
                            score += 10;
                            return false;
                        }
                        return true;
                    });
                    scoreDisplay.textContent = `Pontos: ${score}`;

                    // Detecção de colisão (com a nova lógica da bola)
                    obstacles.forEach(obs => {
                        const dx = ball.x - (obs.x + obs.width / 2);
                        const dy = ball.y - (obs.y + obs.height / 2);
                        const distance = Math.sqrt(dx * dx + dy * dy);

                        if (distance < ball.radius + Math.max(obs.width, obs.height) / 2) {
                            endGame();
                        }
                    });

                    // Troca a imagem do cenário a cada 200 pontos, sempre que score for múltiplo de 200
                    if (typeof window.currentScenarioIndex === 'undefined') {
                        window.currentScenarioIndex = shuffledIndices[shuffledPointer];
                        shuffledPointer++;
                        if (shuffledPointer >= shuffledIndices.length) shuffleIndices();
                    }
                    if (typeof window.lastScenarioChangeScore === 'undefined') window.lastScenarioChangeScore = 0;
                    // Troca o cenário sempre que passar de um múltiplo de 200 pontos, sem repetir até rodar todos
                    if (score > 0 && Math.floor(score / 200) > Math.floor(window.lastScenarioChangeScore / 200)) {
                        // Só troca se a próxima imagem já estiver carregada
                        let nextIndex = shuffledIndices[shuffledPointer];
                        let nextImg = scenarioImages[nextIndex];
                        if (nextImg.complete && nextImg.naturalWidth > 0) {
                            window.currentScenarioIndex = nextIndex;
                            shuffledPointer++;
                            if (shuffledPointer >= shuffledIndices.length) shuffleIndices();
                            window.lastScenarioChangeScore = score;
                        }
                        // Se não estiver carregada, mantém o cenário atual até estar pronta
                    }
                    // 0-50 pontos: fundo estrelado
                    if (score <= 50) {
                        ctx.fillStyle = '#000';
                        ctx.fillRect(0, 0, canvas.width, canvas.height);
                        updateStars();
                        drawStars();
                    } else {
                        const bgImg = scenarioImages[window.currentScenarioIndex];
                        if (bgImg.complete && bgImg.naturalWidth > 0) {
                            ctx.drawImage(bgImg, 0, 0, canvas.width, canvas.height);
                        } else {
                            ctx.fillStyle = '#222';
                            ctx.fillRect(0, 0, canvas.width, canvas.height);
                        }
                    }
                // Controla quando trocar cenário após 50 pontos
                var lastScenarioScore;
                    drawGround();
                    drawBall();
                    drawObstacles();
                    gameLoop = requestAnimationFrame(updateGame);
                }

                function jump() {
                    if (ball.onGround) {
                        ball.yVelocity = -32;
                        ball.onGround = false;
                    }
                }

                function startGame() {
                    // Remove event listeners antigos antes de adicionar novamente
                    document.removeEventListener('keydown', spaceDownHandler);
                    document.removeEventListener('keyup', spaceUpHandler);

                    isPlaying = true;
                    score = 0;
                    obstacles = [];
                    ball.y = canvas.height - ball.radius - groundHeight;
                    ball.rotation = 0;
                    ball.yVelocity = 0; // zera a velocidade vertical
                    ball.onGround = true; // garante que a bola está no chão
                    obstacleSpeed = 4.5;
                    startButton.style.display = 'none';
                    instructions.style.display = 'none';
                    ballSelector.style.display = 'none';
                    initStars();
                    // Reinicializa cenário aleatório
                    shuffleIndices();
                    window.currentScenarioIndex = shuffledIndices[0];
                    shuffledPointer = 1;
                    window.lastScenarioChangeScore = 0;

                    // Adiciona event listeners apenas durante o jogo
                    document.addEventListener('keydown', spaceDownHandler);
                    document.addEventListener('keyup', spaceUpHandler);
                    spacePressed = false;

                    updateGame();
                }

                function endGame() {
                    isPlaying = false;
                    cancelAnimationFrame(gameLoop);
                    startButton.textContent = "Jogar de Novo";
                    startButton.style.display = 'block';
                    instructions.style.display = 'block';
                    ballSelector.style.display = 'flex';
                    showMessage(`Fim de jogo! Pontuação final: ${score}`);

                    // Remove event listeners para evitar múltiplos triggers
                    document.removeEventListener('keydown', spaceDownHandler);
                    document.removeEventListener('keyup', spaceUpHandler);
                    spacePressed = false;
                }

                // Removido os antigos event listeners globais daqui

                // Desabilita botão até carregar todas as imagens
                startButton.disabled = true;
                startButton.textContent = 'Carregando cenários...';
                preloadScenarioImages(() => {
                    startButton.disabled = false;
                    startButton.textContent = 'Iniciar';
                });
                startButton.addEventListener('click', startGame);

                // Event listeners para a seleção da bola
                ballSoccerBtn.addEventListener('click', () => loadBallImage('soccer'));
                ballBasketballBtn.addEventListener('click', () => loadBallImage('basketball'));
                ballVolleyballBtn.addEventListener('click', () => loadBallImage('volleyball'));

                // Carrega a imagem da bola padrão
                loadBallImage(currentBallType);

                // Chama a função de resize inicial para posicionar a bola corretamente
                resizeCanvas();
            }
                        const minSpacing = 220;
            // Lógica do Quiz
            function initQuiz() {
                // Perguntas por tema
                const questionsByTheme = {
                    artes: [
                        { question: "Qual artista pintou o quadro 'O Nascimento de Vênus'?", options: ["Botticelli", "Caravaggio", "Michelangelo", "Rembrandt"], answer: "Botticelli" },
                        { question: "Em que país surgiu o movimento artístico Bauhaus?", options: ["Alemanha", "França", "Itália", "Espanha"], answer: "Alemanha" },
                        { question: "Quem esculpiu a obra 'Davi' em mármore?", options: ["Michelangelo", "Donatello", "Bernini", "Cellini"], answer: "Michelangelo" },
                        { question: "Qual pintor é considerado o precursor do Cubismo?", options: ["Pablo Picasso", "Claude Monet", "Paul Cézanne", "Henri Matisse"], answer: "Pablo Picasso" },
                        { question: "Qual artista é conhecido por suas obras de arte cinética?", options: ["Alexander Calder", "Andy Warhol", "Jackson Pollock", "Joan Miró"], answer: "Alexander Calder" }
                    ],
                    matematica: [
                        { question: "Qual é o menor número primo maior que 100?", options: ["101", "103", "107", "109"], answer: "101" },
                        { question: "Qual é o valor de log₂(32)?", options: ["5", "4", "3", "6"], answer: "5" },
                        { question: "Se x + y = 10 e x - y = 2, qual é o valor de x?", options: ["6", "8", "4", "5"], answer: "6" },
                        { question: "Qual é a derivada de x²?", options: ["2x", "x", "x²", "2"], answer: "2x" },
                        { question: "Qual é o determinante da matriz [[1,2],[3,4]]?", options: ["-2", "2", "-1", "1"], answer: "-2" }
                    ],
                    cinema: [
                        { question: "Qual diretor ganhou o Oscar por 'O Regresso' em 2016?", options: ["Alejandro G. Iñárritu", "Quentin Tarantino", "Martin Scorsese", "Steven Spielberg"], answer: "Alejandro G. Iñárritu" },
                        { question: "Em que ano foi lançado o filme 'Cidadão Kane'?", options: ["1941", "1939", "1950", "1945"], answer: "1941" },
                        { question: "Qual filme ganhou o Oscar de melhor filme em 2020?", options: ["Parasita", "1917", "Coringa", "Era Uma Vez em... Hollywood"], answer: "Parasita" },
                        { question: "Quem interpretou o personagem Coringa em 'O Cavaleiro das Trevas'?", options: ["Heath Ledger", "Joaquin Phoenix", "Jack Nicholson", "Jared Leto"], answer: "Heath Ledger" },
                        { question: "Qual filme de Alfred Hitchcock é famoso pela cena do chuveiro?", options: ["Psicose", "Os Pássaros", "Janela Indiscreta", "Um Corpo que Cai"], answer: "Psicose" }
                    ],
                    musica: [
                        { question: "Qual compositor é autor da Nona Sinfonia?", options: ["Beethoven", "Mozart", "Bach", "Tchaikovsky"], answer: "Beethoven" },
                        { question: "Qual banda lançou o álbum 'The Dark Side of the Moon'?", options: ["Pink Floyd", "The Beatles", "Queen", "Led Zeppelin"], answer: "Pink Floyd" },
                        { question: "Quem é o autor da ópera 'O Barbeiro de Sevilha'?", options: ["Rossini", "Verdi", "Puccini", "Mozart"], answer: "Rossini" },
                        { question: "Qual cantora venceu o Grammy de Álbum do Ano em 2021?", options: ["Taylor Swift", "Billie Eilish", "Dua Lipa", "Beyoncé"], answer: "Taylor Swift" },
                        { question: "Qual instrumento é conhecido como 'rei dos instrumentos'?", options: ["Órgão", "Violino", "Piano", "Trompete"], answer: "Órgão" }
                    ],
                    animais: [
                        { question: "Qual animal possui o maior tempo de gestação?", options: ["Elefante", "Baleia-azul", "Girafa", "Rinoceronte"], answer: "Elefante" },
                        { question: "Qual é o único mamífero capaz de voar?", options: ["Morcego", "Esquilo", "Pato", "Canguru"], answer: "Morcego" },
                        { question: "Qual animal tem o veneno mais potente do mundo?", options: ["Cubozoa (vespa-do-mar)", "Cobra-rei", "Aranha-armadeira", "Escorpião"], answer: "Cubozoa (vespa-do-mar)" },
                        { question: "Qual é o maior réptil do planeta?", options: ["Crocodilo-de-água-salgada", "Jiboia", "Tartaruga-gigante", "Dragão-de-komodo"], answer: "Crocodilo-de-água-salgada" },
                        { question: "Qual ave tem a maior envergadura de asas?", options: ["Albatroz", "Águia", "Condor", "Cisne"], answer: "Albatroz" }
                    ],
                    saude: [
                        { question: "Qual é o maior órgão do corpo humano?", options: ["Pele", "Fígado", "Coração", "Pulmão"], answer: "Pele" },
                        { question: "Qual doença é causada pela deficiência de insulina?", options: ["Diabetes", "Hipertensão", "Anemia", "Tuberculose"], answer: "Diabetes" },
                        { question: "Qual é o nome do processo de formação das células sanguíneas?", options: ["Hematopoiese", "Osmose", "Mitose", "Homeostase"], answer: "Hematopoiese" },
                        { question: "Qual vitamina é essencial para a coagulação do sangue?", options: ["Vitamina K", "Vitamina D", "Vitamina C", "Vitamina A"], answer: "Vitamina K" },
                        { question: "Qual hormônio regula o metabolismo?", options: ["Tiroxina", "Insulina", "Adrenalina", "Cortisol"], answer: "Tiroxina" }
                    ],
                    
                    
                    politica: [
                        { question: "Quem foi o primeiro presidente do Brasil?", options: ["Getúlio Vargas", "Deodoro da Fonseca", "Juscelino Kubitschek", "Tancredo Neves"], answer: "Deodoro da Fonseca" },
                        { question: "Qual é o poder responsável por criar leis?", options: ["Executivo", "Legislativo", "Judiciário", "Militar"], answer: "Legislativo" },
                        { question: "Qual país é uma monarquia parlamentarista?", options: ["Brasil", "Estados Unidos", "Reino Unido", "Argentina"], answer: "Reino Unido" },
                        { question: "Quem é o chefe do poder executivo no Brasil?", options: ["Presidente", "Senador", "Governador", "Prefeito"], answer: "Presidente" },
                        { question: "Qual é o nome do parlamento brasileiro?", options: ["Congresso Nacional", "Assembleia Legislativa", "Câmara Municipal", "Senado Federal"], answer: "Congresso Nacional" }
                    ],
                    cultura: [
                        { question: "Qual é a maior festa popular do Brasil?", options: ["Festa Junina", "Carnaval", "Oktoberfest", "Réveillon"], answer: "Carnaval" },
                        { question: "Qual país é famoso pelo sushi?", options: ["China", "Japão", "Coreia", "Tailândia"], answer: "Japão" },
                        { question: "Qual é o nome do festival de música em Salvador?", options: ["Rock in Rio", "Lollapalooza", "Carnaval", "Festival de Verão"], answer: "Festival de Verão" },
                        { question: "Qual é o nome do evento geek/anime em São Paulo?", options: ["CCXP", "BGS", "Campus Party", "Rock in Rio"], answer: "CCXP" },
                        { question: "Qual personagem é símbolo da cultura pop japonesa?", options: ["Hello Kitty", "Naruto", "Goku", "Sailor Moon"], answer: "Hello Kitty" }
                    ],

                    geral: [
                        { question: "Qual o maior planeta do nosso sistema solar?", options: ["Terra", "Júpiter", "Marte", "Vênus"], answer: "Júpiter" },
                        { question: "Qual o nome do satélite natural da Terra?", options: ["Fobos", "Deimos", "Lua", "Titã"], answer: "Lua" },
                        { question: "Quem pintou a 'Mona Lisa'?", options: ["Van Gogh", "Picasso", "Da Vinci", "Rembrandt"], answer: "Da Vinci" },
                        { question: "Qual é o menor continente do mundo?", options: ["Europa", "Oceania", "África", "América do Sul"], answer: "Oceania" },
                        { question: "Quem escreveu 'O Pequeno Príncipe'?", options: ["J.K. Rowling", "Antoine de Saint-Exupéry", "Machado de Assis", "Monteiro Lobato"], answer: "Antoine de Saint-Exupéry" },
                        { question: "Qual animal é símbolo da paz?", options: ["Leão", "Pomba", "Águia", "Cavalo"], answer: "Pomba" }
                    ],
                    ciencia: [
                        { question: "Qual é o símbolo químico da água?", options: ["H2O", "CO2", "O2", "NaCl"], answer: "H2O" },
                        { question: "Qual planeta é conhecido como planeta vermelho?", options: ["Vênus", "Marte", "Júpiter", "Saturno"], answer: "Marte" },
                        { question: "O que as plantas produzem na fotossíntese?", options: ["Oxigênio", "Gás Carbônico", "Água", "Sal"], answer: "Oxigênio" },
                        { question: "Qual é o maior órgão do corpo humano?", options: ["Coração", "Pele", "Fígado", "Pulmão"], answer: "Pele" },
                        { question: "Qual gás é essencial para a respiração humana?", options: ["Hidrogênio", "Oxigênio", "Gás Carbônico", "Nitrogênio"], answer: "Oxigênio" },
                        { question: "O que é DNA?", options: ["Ácido desoxirribonucleico", "Ácido ribonucleico", "Ácido sulfúrico", "Ácido clorídrico"], answer: "Ácido desoxirribonucleico" }
                    ],
                    historia: [
                        { question: "Quem foi o primeiro presidente do Brasil?", options: ["Getúlio Vargas", "Deodoro da Fonseca", "Dom Pedro II", "Juscelino Kubitschek"], answer: "Deodoro da Fonseca" },
                        { question: "Em que ano ocorreu a Proclamação da República?", options: ["1889", "1822", "1500", "1922"], answer: "1889" },
                        { question: "Quem descobriu o Brasil?", options: ["Pedro Álvares Cabral", "Cristóvão Colombo", "Vasco da Gama", "Américo Vespúcio"], answer: "Pedro Álvares Cabral" },
                        { question: "Quem foi o imperador francês que conquistou grande parte da Europa?", options: ["Luís XIV", "Carlos Magno", "Napoleão Bonaparte", "Luís XVI"], answer: "Napoleão Bonaparte" },
                        { question: "Qual civilização construiu as pirâmides de Gizé?", options: ["Maias", "Egípcios", "Romanos", "Gregos"], answer: "Egípcios" },
                        { question: "Quem foi o líder do movimento dos direitos civis nos EUA?", options: ["Nelson Mandela", "Martin Luther King Jr.", "Malcolm X", "Barack Obama"], answer: "Martin Luther King Jr." }
                    ],
                    geografia: [
                        { question: "Qual é o maior país do mundo em extensão territorial?", options: ["Brasil", "Canadá", "China", "Rússia"], answer: "Rússia" },
                        { question: "Qual é o rio mais extenso do mundo?", options: ["Nilo", "Amazonas", "Yangtzé", "Mississippi"], answer: "Amazonas" },
                        { question: "Em que continente está o deserto do Saara?", options: ["Ásia", "África", "América", "Europa"], answer: "África" },
                        { question: "Qual é o menor país do mundo?", options: ["Mônaco", "Vaticano", "San Marino", "Liechtenstein"], answer: "Vaticano" },
                        { question: "Qual oceano banha o litoral brasileiro?", options: ["Atlântico", "Índico", "Pacífico", "Ártico"], answer: "Atlântico" },
                        { question: "Qual país tem a maior população do mundo?", options: ["Índia", "Estados Unidos", "China", "Indonésia"], answer: "China" }
                    ],
                    esportes: [
                        { question: "Quantos jogadores tem um time de futebol?", options: ["9", "10", "11", "12"], answer: "11" },
                        { question: "Em que país foram realizados os Jogos Olímpicos de 2016?", options: ["China", "Brasil", "Rússia", "Grécia"], answer: "Brasil" },
                        { question: "Qual é o esporte praticado na NBA?", options: ["Vôlei", "Basquete", "Beisebol", "Futebol Americano"], answer: "Basquete" },
                        { question: "Qual país é conhecido pelo esporte sumô?", options: ["China", "Japão", "Coreia do Sul", "Tailândia"], answer: "Japão" },
                        { question: "Em que esporte se usa raquete e peteca?", options: ["Tênis", "Badminton", "Squash", "Pingue-pongue"], answer: "Badminton" },
                        { question: "Qual é o maior evento esportivo do mundo?", options: ["Copa do Mundo", "Super Bowl", "Olimpíadas", "Tour de France"], answer: "Olimpíadas" }
                    ],
                    entretenimento: [
                        { question: "Quem é o autor de Harry Potter?", options: ["J.K. Rowling", "Stephen King", "Suzanne Collins", "Rick Riordan"], answer: "J.K. Rowling" },
                        { question: "Qual filme ganhou o Oscar de melhor filme em 2020?", options: ["1917", "Parasita", "Coringa", "Era Uma Vez em... Hollywood"], answer: "Parasita" },
                        { question: "Qual super-herói é conhecido como 'Homem de Ferro'?", options: ["Bruce Wayne", "Tony Stark", "Clark Kent", "Peter Parker"], answer: "Tony Stark" },
                        { question: "Qual banda ficou famosa com a música 'Hey Jude'?", options: ["Queen", "The Beatles", "Pink Floyd", "Rolling Stones"], answer: "The Beatles" },
                        { question: "Quem é o personagem principal de 'O Rei Leão'?", options: ["Mufasa", "Scar", "Simba", "Timon"], answer: "Simba" },
                        { question: "Qual é o nome do bruxo rival de Harry Potter?", options: ["Dumbledore", "Voldemort", "Snape", "Sirius Black"], answer: "Voldemort" }
                    ],
                    tecnologia: [
                        { question: "Qual empresa desenvolveu o sistema operacional Windows?", options: ["Apple", "Microsoft", "Google", "IBM"], answer: "Microsoft" },
                        { question: "O que significa a sigla 'CPU'?", options: ["Central Processing Unit", "Computer Personal Unit", "Central Print Unit", "Control Panel Unit"], answer: "Central Processing Unit" },
                        { question: "Qual linguagem é usada para criar páginas web?", options: ["HTML", "Python", "C++", "Java"], answer: "HTML" },
                        { question: "Quem criou o Facebook?", options: ["Bill Gates", "Steve Jobs", "Mark Zuckerberg", "Elon Musk"], answer: "Mark Zuckerberg" },
                        { question: "O que é um smartphone?", options: ["Telefone fixo", "Celular inteligente", "Tablet", "Notebook"], answer: "Celular inteligente" },
                        { question: "Qual é o sistema operacional do iPhone?", options: ["Android", "iOS", "Windows Phone", "Symbian"], answer: "iOS" }
                    ],
                    literatura: [
                        { question: "Quem escreveu 'Dom Casmurro'?", options: ["Machado de Assis", "José de Alencar", "Carlos Drummond", "Clarice Lispector"], answer: "Machado de Assis" },
                        { question: "'O Pequeno Príncipe' foi escrito em que idioma originalmente?", options: ["Francês", "Inglês", "Português", "Espanhol"], answer: "Francês" },
                        { question: "Quem é o autor de 'O Senhor dos Anéis'?", options: ["J.R.R. Tolkien", "C.S. Lewis", "George R.R. Martin", "J.K. Rowling"], answer: "J.R.R. Tolkien" },
                        { question: "Quem escreveu 'Memórias Póstumas de Brás Cubas'?", options: ["Machado de Assis", "José Saramago", "Eça de Queirós", "Graciliano Ramos"], answer: "Machado de Assis" },
                        { question: "Qual autor brasileiro escreveu 'O Sítio do Picapau Amarelo'?", options: ["Monteiro Lobato", "Machado de Assis", "Carlos Drummond", "Cecília Meireles"], answer: "Monteiro Lobato" },
                        { question: "Quem escreveu 'Romeu e Julieta'?", options: ["William Shakespeare", "Jane Austen", "Charles Dickens", "Victor Hugo"], answer: "William Shakespeare" }
                    ]
                };

                let questions = [];
                let currentQuestionIndex = 0;
                let score = 0;

                const questionText = document.getElementById('question-text');
                const optionsContainer = document.getElementById('options');
                const resultDisplay = document.getElementById('result');
                const nextBtn = document.getElementById('next-btn');
                const startScreen = document.getElementById('quiz-start-screen');
                const startBtn = document.getElementById('quiz-start-btn');
                const themeScreen = document.getElementById('quiz-theme-screen');

                let currentTheme = 'geral';
                const quizTitle = document.querySelector('#quiz-game .quiz-container h2');
                function showQuestion() {
                    const currentQuestion = questions[currentQuestionIndex];
                    // Atualiza o título do quiz conforme o tema
                    if (quizTitle) {
                        let themeName = '';
                        switch(currentTheme) {
                            case 'geral': themeName = 'Conhecimentos Gerais'; break;
                            case 'ciencia': themeName = 'Ciências'; break;
                            case 'historia': themeName = 'História'; break;
                            case 'geografia': themeName = 'Geografia'; break;
                            case 'esportes': themeName = 'Esportes'; break;
                            case 'entretenimento': themeName = 'Entretenimento'; break;
                            case 'tecnologia': themeName = 'Tecnologia'; break;
                            case 'literatura': themeName = 'Literatura'; break;
                            default: themeName = 'Quiz'; break;
                        }
                        quizTitle.textContent = `Quiz de ${themeName}`;
                    }
                    questionText.textContent = currentQuestion.question;
                    optionsContainer.innerHTML = '';
                    resultDisplay.textContent = '';
                    nextBtn.style.display = 'none';

                    currentQuestion.options.forEach(option => {
                        const button = document.createElement('button');
                        button.textContent = option;
                        button.addEventListener('click', () => checkAnswer(option, currentQuestion.answer));
                        optionsContainer.appendChild(button);
                    });
                }

                function checkAnswer(selectedOption, correctAnswer) {
                    const buttons = optionsContainer.querySelectorAll('button');
                    buttons.forEach(button => {
                        button.disabled = true;
                        if (button.textContent === correctAnswer) {
                            button.classList.add('correct');
                        } else if (button.textContent === selectedOption) {
                            button.classList.add('wrong');
                        }
                    });

                    if (selectedOption === correctAnswer) {
                        score++;
                        resultDisplay.textContent = "Correto!";
                        resultDisplay.style.color = 'green';
                    } else {
                        resultDisplay.textContent = "Errado!";
                        resultDisplay.style.color = 'red';
                    }

                    nextBtn.style.display = 'block';
                }

                nextBtn.addEventListener('click', () => {
                    currentQuestionIndex++;
                    resultDisplay.textContent = '';
                    if (currentQuestionIndex < questions.length) {
                        showQuestion();
                    } else {
                        questionText.textContent = `Quiz Concluído! Sua pontuação: ${score} de ${questions.length}`;
                        optionsContainer.innerHTML = '';
                        nextBtn.style.display = 'none';
                        showMessage(`Pontuação final: ${score}/${questions.length}`);
                        // Adiciona botão de jogar novamente
                        let replayBtn = document.createElement('button');
                        replayBtn.id = 'quiz-replay-btn';
                        replayBtn.textContent = 'Jogar Novamente';
                        replayBtn.style.marginTop = '24px';
                        replayBtn.style.padding = '14px 32px';
                        replayBtn.style.fontSize = '1.1rem';
                        replayBtn.style.background = '#FFA000';
                        replayBtn.style.color = '#fff';
                        replayBtn.style.border = 'none';
                        replayBtn.style.borderRadius = '10px';
                        replayBtn.style.cursor = 'pointer';
                        replayBtn.style.fontWeight = 'bold';
                        optionsContainer.appendChild(replayBtn);
                        replayBtn.addEventListener('click', () => {
                            // Volta para tela de temas
                            themeScreen.style.display = 'flex';
                            questionText.textContent = '';
                            optionsContainer.innerHTML = '';
                            resultDisplay.textContent = '';
                            nextBtn.style.display = 'none';
                        });
                    }
                });

                // Mostra tela inicial ao entrar
                if (startScreen) startScreen.style.display = 'flex';
                if (themeScreen) themeScreen.style.display = 'none';

                if (startBtn) {
                    startBtn.onclick = function() {
                        startScreen.style.display = 'none';
                        if (themeScreen) themeScreen.style.display = 'flex';
                    };
                }

                // Seleção de tema
                if (themeScreen) {
                    themeScreen.querySelectorAll('.quiz-theme-btn').forEach(btn => {
                        btn.onclick = function() {
                            const theme = btn.getAttribute('data-theme');
                            currentTheme = theme;
                            questions = questionsByTheme[theme] || questionsByTheme['geral'];
                            currentQuestionIndex = 0;
                            score = 0;
                            themeScreen.style.display = 'none';
                            showQuestion();
                        };
                    });
                }
            }

            // Lógica do Teste de Digitação
            function initTypingGame() {
                const scoreDisplay = document.getElementById('typing-score');
                let score = 0;
                    score = 0;
                    if (scoreDisplay) scoreDisplay.textContent = 'Pontuação: 0';
                const easyTexts = [
                    "O sol brilha.",
                    "Eu gosto de pizza.",
                    "O gato dorme.",
                    "Hoje é segunda-feira.",
                    "A bola é azul.",
                    "Vamos brincar?",
                    "O carro é rápido.",
                    "A porta está aberta.",
                    "O cachorro late.",
                    "A água está fria.",
                    "O livro está na mesa.",
                    "A menina sorri.",
                    "O pássaro canta.",
                    "O leite está gelado.",
                    "A janela está fechada.",
                    "O relógio marca nove horas.",
                    "O sapato é novo.",
                    "A flor é vermelha.",
                    "O bolo está pronto.",
                    "O ônibus chegou cedo.",
                    "A luz está acesa.",
                    "O menino corre.",
                    "A cadeira é confortável.",
                    "O sorvete derreteu.",
                    "O peixe nada no aquário.",
                    "A chuva caiu forte.",
                    "O papel está em branco.",
                    "O copo quebrou.",
                    "O telefone tocou.",
                    "A porta rangeu ao abrir.",
                    "O sapato está apertado.",
                    "O cachorro pulou o muro.",
                    "A criança desenhou um sol.",
                    "O leite derramou na mesa.",
                    "O gato subiu na árvore.",
                    "O bolo ficou delicioso.",
                    "A bola caiu no lago.",
                    "O menino ganhou um presente.",
                    "A menina penteou o cabelo.",
                    "O ônibus está atrasado.",
                    "O relógio parou de funcionar.",
                    "O sorvete caiu no chão.",
                    "A janela quebrou com o vento.",
                    "O carro buzinou forte.",
                    "O pássaro voou alto.",
                    "A luz apagou de repente.",
                    "O copo caiu da mesa.",
                    "O menino sorriu feliz.",
                    "A flor murchou no vaso.",
                    "O cachorro encontrou o osso.",
                    "A porta fechou devagar.",
                    "O bolo cresceu no forno.",
                    "O peixe pulou na água.",
                    "A menina ganhou um doce.",
                    "O gato dormiu no sofá.",
                    "O ônibus virou a esquina.",
                    "O relógio despertou cedo.",
                    "O sorvete estava derretendo.",
                    "A janela abriu com o vento.",
                    "O carro estacionou rápido."
                ];
                const mediumTexts = [
                    "O computador precisa de energia para funcionar corretamente.",
                    "A professora explicou a matéria de forma clara e objetiva.",
                    "O vento forte derrubou algumas árvores na rua ontem à noite.",
                    "A biblioteca da escola possui muitos livros interessantes.",
                    "O time treinou bastante para vencer o campeonato estadual.",
                    "A internet facilita a comunicação entre pessoas de diferentes países.",
                    "O aluno resolveu todos os exercícios de matemática sem ajuda.",
                    "A viagem de férias foi divertida e cheia de aventuras.",
                    "O filme começou atrasado por causa da chuva.",
                    "O médico recomendou uma alimentação saudável.",
                    "A música alta incomodou os vizinhos durante a noite.",
                    "O cachorro encontrou o brinquedo perdido no jardim.",
                    "A professora pediu silêncio na sala de aula.",
                    "O elevador ficou parado entre dois andares.",
                    "O artista pintou um quadro colorido.",
                    "O aluno esqueceu o material em casa.",
                    "O ônibus estava lotado no horário de pico.",
                    "A criança desenhou uma casa com árvores.",
                    "O atleta conquistou uma medalha de ouro.",
                    "O bolo queimou porque ficou muito tempo no forno.",
                    "O policial ajudou a senhora a atravessar a rua.",
                    "O médico atendeu muitos pacientes hoje.",
                    "O time comemorou a vitória no vestiário.",
                    "O estudante revisou a matéria para a prova.",
                    "O gato subiu no telhado para caçar pássaros.",
                    "O relógio despertou cedo nesta manhã.",
                    "O professor corrigiu as provas rapidamente.",
                    "O carro ficou sem gasolina na estrada.",
                    "O menino esqueceu o guarda-chuva em casa.",
                    "A família viajou para o interior nas férias.",
                    "O diretor anunciou mudanças importantes na escola.",
                    "O time adversário jogou com muita determinação.",
                    "A tempestade causou falta de energia em vários bairros.",
                    "O aluno apresentou um excelente trabalho de ciências.",
                    "O ônibus escolar quebrou no caminho.",
                    "A professora elogiou o comportamento da turma.",
                    "O cachorro latiu durante toda a noite.",
                    "O médico receitou um remédio para dor de cabeça.",
                    "O atleta treinou duro para a competição.",
                    "A família comemorou o aniversário da avó.",
                    "O estudante esqueceu o caderno em casa.",
                    "O policial prendeu o ladrão rapidamente.",
                    "O artista expôs suas obras na galeria.",
                    "O elevador foi consertado ontem.",
                    "O time perdeu o jogo por um ponto.",
                    "A criança aprendeu a andar de bicicleta.",
                    "O professor explicou a lição com paciência.",
                    "O carro foi rebocado por estacionamento irregular.",
                    "O aluno tirou nota máxima na prova.",
                    "A viagem de ônibus foi longa e cansativa.",
                    "O cachorro fugiu pelo portão aberto.",
                    "O estudante participou da feira de ciências.",
                    "O médico realizou uma cirurgia delicada.",
                    "O time treinou sob chuva forte.",
                    "A professora distribuiu as provas corrigidas.",
                    "O artista ganhou um prêmio importante.",
                    "O elevador ficou preso por alguns minutos.",
                    "O aluno esqueceu de fazer a lição de casa.",
                    "O ônibus chegou lotado na estação.",
                    "A família viajou para a praia nas férias."
                ];
                const hardTexts = [
                    "A inteligência artificial está revolucionando diversos setores da sociedade, promovendo avanços significativos na medicina, educação e indústria.",
                    "Durante a conferência internacional, especialistas debateram sobre os impactos das novas tecnologias no mercado de trabalho globalizado.",
                    "A sustentabilidade ambiental depende de ações conjuntas entre governos, empresas e cidadãos para garantir um futuro equilibrado para as próximas gerações.",
                    "A complexidade dos algoritmos criptográficos modernos garante a segurança das transações financeiras realizadas pela internet.",
                    "O desenvolvimento de vacinas eficazes exige anos de pesquisa, testes clínicos rigorosos e colaboração internacional.",
                    "A teoria da relatividade de Einstein mudou profundamente a compreensão humana sobre o tempo e o espaço.",
                    "A preservação da biodiversidade é fundamental para o equilíbrio dos ecossistemas e a sobrevivência de inúmeras espécies.",
                    "A automação industrial tem aumentado a produtividade, mas também traz desafios para a qualificação da mão de obra.",
                    "A análise de grandes volumes de dados permite identificar padrões e tendências antes invisíveis.",
                    "A ética no uso de dados pessoais é um tema central no debate sobre privacidade digital.",
                    "A nanotecnologia está possibilitando avanços inéditos no tratamento de doenças crônicas e degenerativas.",
                    "A exploração espacial exige investimentos elevados e cooperação internacional entre agências e empresas privadas.",
                    "A computação quântica promete resolver problemas complexos em segundos, revolucionando a ciência e a tecnologia.",
                    "A crise hídrica mundial demanda soluções inovadoras para o uso racional da água.",
                    "A globalização influencia diretamente os hábitos culturais e econômicos das populações.",
                    "A educação a distância ganhou destaque com o avanço das plataformas digitais.",
                    "A segurança cibernética tornou-se prioridade em empresas de todos os portes.",
                    "A biotecnologia permite a criação de alimentos geneticamente modificados para combater a fome.",
                    "A robótica está presente em linhas de produção, hospitais e até residências.",
                    "A mudança climática é um dos maiores desafios enfrentados pela humanidade no século XXI.",
                    "A inteligência emocional é fundamental para o sucesso profissional e pessoal.",
                    "A economia circular propõe o reaproveitamento de recursos para reduzir o impacto ambiental.",
                    "A democratização do acesso à informação transformou a sociedade contemporânea.",
                    "A pesquisa científica depende de financiamento contínuo e políticas públicas eficazes.",
                    "A mobilidade urbana sustentável requer planejamento integrado e transporte eficiente."
                    ,"A inteligência artificial generativa está mudando a forma como criamos conteúdo digital em diversas áreas.",
                    "A computação em nuvem permite o armazenamento e processamento de dados em escala global.",
                    "A energia renovável é essencial para combater o aquecimento global e preservar o meio ambiente.",
                    "A medicina personalizada utiliza dados genéticos para oferecer tratamentos mais eficazes.",
                    "A ética em inteligência artificial envolve questões complexas sobre responsabilidade e transparência.",
                    "A automação de processos robóticos está otimizando tarefas repetitivas em empresas.",
                    "A análise preditiva utiliza algoritmos para antecipar tendências de mercado.",
                    "A segurança de redes é fundamental para proteger informações sensíveis contra ataques cibernéticos.",
                    "A educação híbrida combina aulas presenciais e online para ampliar o acesso ao conhecimento.",
                    "A impressão 3D está revolucionando a fabricação de peças e próteses personalizadas.",
                    "A economia digital depende da conectividade e da inovação tecnológica constante.",
                    "A inteligência coletiva emerge da colaboração entre pessoas e máquinas conectadas.",
                    "A sustentabilidade urbana exige políticas públicas integradas e participação social.",
                    "A biomedicina avança com o uso de células-tronco e terapias genéticas inovadoras.",
                    "A privacidade de dados é um direito fundamental na sociedade da informação.",
                    "A inteligência artificial pode ajudar a prever desastres naturais e salvar vidas.",
                    "A robótica educacional estimula o interesse de jovens por ciência e tecnologia.",
                    "A economia criativa valoriza o talento humano e a originalidade nas produções culturais.",
                    "A mobilidade elétrica reduz a emissão de poluentes nas grandes cidades.",
                    "A pesquisa interdisciplinar integra conhecimentos de diferentes áreas para resolver problemas complexos."
                ];

                let texts = easyTexts;
                let currentIndex = 0;
                let startTime;
                let timer;
                let selectedDifficulty = null;
                let countdownInterval = null;
                let gameTimer = null;
                let timeLeft = 180; // 3 minutos em segundos
                let completedCount = 0;

                const textDisplay = document.getElementById('text-display');
                const typingInput = document.getElementById('typing-input');
                const wpmDisplay = document.getElementById('wpm');
                const accuracyDisplay = document.getElementById('accuracy');
                const timeDisplay = document.getElementById('time');
                const startScreen = document.getElementById('typing-start-screen');
                const startBtn = document.getElementById('typing-start-btn');
                const difficultyScreen = document.getElementById('typing-difficulty-screen');
                const countdownScreen = document.getElementById('typing-countdown-screen');
                const countdownNumber = document.getElementById('typing-countdown-number');
                let nextBtn = document.getElementById('typing-next-btn');
                if (!nextBtn) {
                    nextBtn = document.createElement('button');
                    nextBtn.id = 'typing-next-btn';
                    nextBtn.textContent = 'Próxima';
                    nextBtn.style.display = 'none';
                    nextBtn.style.marginTop = '18px';
                    nextBtn.style.padding = '12px 32px';
                    nextBtn.style.fontSize = '1.1rem';
                    nextBtn.style.background = '#4CAF50';
                    nextBtn.style.color = '#fff';
                    nextBtn.style.border = 'none';
                    nextBtn.style.borderRadius = '10px';
                    nextBtn.style.cursor = 'pointer';
                    nextBtn.style.fontWeight = 'bold';
                    textDisplay.parentNode.insertBefore(nextBtn, textDisplay.nextSibling);
                }

                function showDifficultyScreen() {
                    if (difficultyScreen) difficultyScreen.style.display = 'flex';
                    if (startScreen) startScreen.style.display = 'none';
                    if (countdownScreen) countdownScreen.style.display = 'none';
                }

                function hideDifficultyScreen() {
                    if (difficultyScreen) difficultyScreen.style.display = 'none';
                }

                function showCountdownScreen(callback) {
                    if (countdownScreen) countdownScreen.style.display = 'flex';
                    if (difficultyScreen) difficultyScreen.style.display = 'none';
                    if (startScreen) startScreen.style.display = 'none';
                    let count = 5;
                    countdownNumber.textContent = count;
                    countdownInterval = setInterval(() => {
                        count--;
                        countdownNumber.textContent = count;
                        if (count <= 0) {
                            clearInterval(countdownInterval);
                            if (countdownScreen) countdownScreen.style.display = 'none';
                            callback();
                        }
                    }, 1000);
                }

                function startGame() {
                    typingInput.value = '';
                    typingInput.disabled = false;
                    typingInput.focus();
                    currentIndex = 0;
                    completedCount = 0;
                    // Só inicializa o tempo se não estiver rodando
                    if (typeof window.typingGameTimerStarted === 'undefined' || !window.typingGameTimerStarted) {
                        timeLeft = 180;
                        updateTimeDisplay();
                        if (gameTimer) clearInterval(gameTimer);
                        gameTimer = setInterval(() => {
                            timeLeft--;
                            updateTimeDisplay();
                            if (timeLeft <= 0) {
                                endGame(true);
                            }
                        }, 1000);
                        window.typingGameTimerStarted = true;
                    }
                    showNextText();
                }

                function showNextText() {
                    typingInput.value = '';
                    typingInput.disabled = false;
                    typingInput.focus();
                    const currentText = texts[currentIndex % texts.length];
                    if (textDisplay) textDisplay.innerHTML = currentText.split('').map(char => `<span>${char}</span>`).join('');
                    if (wpmDisplay) wpmDisplay.textContent = 0;
                    if (accuracyDisplay) accuracyDisplay.textContent = 100;
                    startTime = Date.now();
                    if (timer) clearInterval(timer);
                    timer = setInterval(updateTimer, 1000);
                    if (nextBtn) nextBtn.style.display = 'none';
                }

                function checkTyping() {
                    const currentText = texts[currentIndex % texts.length];
                    const inputText = typingInput.value;
                    let correctChars = 0;
                    const spans = textDisplay.querySelectorAll('span');
                    spans.forEach((charSpan, index) => {
                        const char = currentText[index];
                        if (index < inputText.length) {
                            if (inputText[index] === char) {
                                charSpan.className = 'correct';
                                correctChars++;
                            } else {
                                charSpan.className = 'incorrect';
                            }
                        } else {
                            charSpan.className = '';
                        }
                    });
                    const accuracy = inputText.length > 0 ? Math.round((correctChars / inputText.length) * 100) : 100;
                    if (accuracyDisplay) accuracyDisplay.textContent = accuracy;
                    const wordsTyped = inputText.trim().split(/\s+/).filter(word => word).length;
                    const elapsedTime = (Date.now() - startTime) / 1000;
                    const wpm = Math.round((wordsTyped / elapsedTime) * 60);
                    if (wpmDisplay) wpmDisplay.textContent = wpm;
                    if (inputText.length === currentText.length && inputText === currentText) {
                        completedCount++;
                        score++;
                        if (scoreDisplay) scoreDisplay.textContent = 'Pontuação: ' + score;
                        typingInput.disabled = true;
                        if (nextBtn) {
                            nextBtn.style.display = 'inline-block';
                            nextBtn.onclick = function() {
                                typingInput.disabled = false;
                                nextBtn.style.display = 'none';
                                currentIndex++;
                                showNextText();
                            };
                        }
                    }
                }

                function updateTimer() {
                    const elapsedTime = (Date.now() - startTime) / 1000;
                    // timeDisplay.textContent = Math.round(elapsedTime); // Não sobrescreve o tempo global
                }

                function updateTimeDisplay() {
                    const min = Math.floor(timeLeft / 60);
                    const sec = timeLeft % 60;
                    timeDisplay.textContent = `${min}:${sec.toString().padStart(2, '0')}`;
                }

                function endGame(timeIsUp = false) {
                    clearInterval(timer);
                    if (gameTimer) clearInterval(gameTimer);
                    window.typingGameTimerStarted = false;
                    typingInput.disabled = true;
                    if (timeIsUp) {
                        showMessage(`Tempo esgotado! Pontuação final: ${score}`);
                        setTimeout(() => {
                            if (startScreen) startScreen.style.display = 'flex';
                            if (difficultyScreen) difficultyScreen.style.display = 'none';
                            if (countdownScreen) countdownScreen.style.display = 'none';
                            currentIndex = 0;
                        }, 2000);
                    } else {
                        const finalAccuracy = accuracyDisplay ? accuracyDisplay.textContent : '';
                        const finalWPM = wpmDisplay ? wpmDisplay.textContent : '';
                        showMessage(`Texto finalizado! WPM: ${finalWPM}, Precisão: ${finalAccuracy}%, Pontuação: ${score}`);
                        setTimeout(() => {
                            showNextText();
                        }, 400);
                    }
                }

                function showStartScreen() {
                    if (startScreen) startScreen.style.display = 'flex';
                    if (difficultyScreen) difficultyScreen.style.display = 'none';
                    if (countdownScreen) countdownScreen.style.display = 'none';
                    typingInput.disabled = true;
                }

                function hideStartScreen() {
                    if (startScreen) startScreen.style.display = 'none';
                }

                if (startBtn) {
                    startBtn.onclick = function() {
                        hideStartScreen();
                        showDifficultyScreen();
                    };
                }

                // Dificuldade: fácil, médio, difícil
                if (difficultyScreen) {
                    difficultyScreen.querySelectorAll('.typing-difficulty-btn').forEach(btn => {
                        btn.onclick = function() {
                            selectedDifficulty = btn.getAttribute('data-difficulty');
                            // Seleciona frases conforme dificuldade
                            if (selectedDifficulty === 'facil') {
                                texts = easyTexts;
                            } else if (selectedDifficulty === 'medio') {
                                texts = mediumTexts;
                            } else {
                                texts = hardTexts;
                            }
                            hideDifficultyScreen();
                            showCountdownScreen(() => {
                                currentIndex = 0;
                                startGame();
                            });
                        };
                    });
                }

                typingInput.removeEventListener('input', checkTyping);
                typingInput.addEventListener('input', checkTyping);

                // Sempre mostra a tela inicial ao entrar no jogo
                showStartScreen();
            }

            // Inicializa a tela principal ao carregar
            showMainScreen();
        });

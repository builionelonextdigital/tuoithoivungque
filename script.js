// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling function
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Story carousel functionality
let currentStory = 0;
const stories = document.querySelectorAll('.story-card');

function changeStory(direction) {
    stories[currentStory].classList.remove('active');
    currentStory += direction;
    
    if (currentStory >= stories.length) {
        currentStory = 0;
    } else if (currentStory < 0) {
        currentStory = stories.length - 1;
    }
    
    stories[currentStory].classList.add('active');
}

// Auto-rotate stories
setInterval(() => {
    changeStory(1);
}, 5000);

// Game interaction functions
function playGame(gameType) {
    // Add visual feedback
    const button = event.target;
    button.style.transform = 'scale(0.95)';
    button.textContent = 'Đang tải...';
    
    setTimeout(() => {
        button.style.transform = 'scale(1)';
        button.textContent = 'Chơi Ngay';
        
        // Scroll to interactive section
        scrollToSection('interactive-section');
        startMiniGame(gameType);
    }, 1000);
}

// Mini game implementations
function startMiniGame(gameType) {
    const gameArea = document.getElementById('game-area');
    
    switch(gameType) {
        case 'keo-co':
            createKeoCoGame();
            break;
        case 'o-an-quan':
            createOAnQuanGame();
            break;
        case 'nhay-day':
            createNhayDayGame();
            break;
        case 'banh-da':
            createBanhDaGame();
            break;
        case 'banh-dung':
            createBanhDungGame();
            break;
        case 'tho-chim':
            createThoChimGame();
            break;
        default:
            showGameSelector();
    }
}

function showGameSelector() {
    const gameArea = document.getElementById('game-area');
    gameArea.innerHTML = `
        <div class="game-selector">
            <h3>Chọn trò chơi để chơi:</h3>
            <div class="mini-games">
                <button class="mini-game-btn" onclick="startMiniGame('keo-co')">🤝 Kéo Co</button>
                <button class="mini-game-btn" onclick="startMiniGame('o-an-quan')">🎯 Ô Ăn Quan</button>
                <button class="mini-game-btn" onclick="startMiniGame('nhay-day')">🦘 Nhảy Dây</button>
                <button class="mini-game-btn" onclick="startMiniGame('banh-da')">⚽ Bắn Bi</button>
                <button class="mini-game-btn" onclick="startMiniGame('banh-dung')">🏓 Bắn Đung</button>
                <button class="mini-game-btn" onclick="startMiniGame('tho-chim')">🕊️ Thả Chim</button>
            </div>
        </div>
    `;
}

function createKeoCoGame() {
    const gameArea = document.getElementById('game-area');
    let team1Score = 0;
    let team2Score = 0;
    let isPlaying = false;
    let tension = 50;
    let round = 1;
    let maxRounds = 5;
    
    gameArea.innerHTML = `
        <div class="keo-co-game">
            <h3>🤝 Trò Chơi Kéo Co</h3>
            <div class="game-status">Vòng ${round}/${maxRounds} - Ai sẽ thắng?</div>
            <div class="team-display">
                <div class="team" id="team1">
                    <h4>Đội 1</h4>
                    <div class="score">${team1Score}</div>
                    <button class="pull-button" onclick="pullRope(1)">Kéo Mạnh!</button>
                    <div class="power-meter" id="power1"></div>
                </div>
                <div class="rope-container">
                    <div class="rope" id="rope"></div>
                    <div class="tension-indicator">
                        <div class="tension-bar" id="tension-bar"></div>
                    </div>
                </div>
                <div class="team" id="team2">
                    <h4>Đội 2</h4>
                    <div class="score">${team2Score}</div>
                    <button class="pull-button" onclick="pullRope(2)">Kéo Mạnh!</button>
                    <div class="power-meter" id="power2"></div>
                </div>
            </div>
            <div class="game-info">
                <p>Nhấn và giữ nút để tăng sức mạnh, thả để kéo!</p>
                <button class="mini-game-btn" onclick="showGameSelector()">Chọn trò khác</button>
            </div>
        </div>
    `;
    
    // Store game state
    window.keoCoState = { 
        team1Score, 
        team2Score, 
        isPlaying, 
        tension, 
        round, 
        maxRounds,
        team1Power: 0,
        team2Power: 0
    };
    
    updateTensionBar();
    startPowerMeter();
}

function pullRope(team) {
    if (window.keoCoState.isPlaying) return;
    
    window.keoCoState.isPlaying = true;
    
    // Visual feedback
    const buttons = document.querySelectorAll('.pull-button');
    buttons.forEach(btn => btn.disabled = true);
    
    // Start power building
    const powerInterval = setInterval(() => {
        window.keoCoState[`team${team}Power`] = Math.min(100, window.keoCoState[`team${team}Power`] + 2);
        updatePowerMeter(team);
    }, 50);
    
    // Simulate pulling with tension
    const rope = document.querySelector('.rope');
    const tensionBar = document.getElementById('tension-bar');
    
    rope.classList.add(team === 1 ? 'pulling-left' : 'pulling-right');
    
    // Increase tension
    window.keoCoState.tension += Math.random() * 20 + 10;
    updateTensionBar();
    
    setTimeout(() => {
        clearInterval(powerInterval);
        
        // Calculate winner based on power and tension
        const team1Power = window.keoCoState.team1Power + Math.random() * 20;
        const team2Power = window.keoCoState.team2Power + Math.random() * 20;
        const winner = team1Power > team2Power ? 1 : 2;
        
        // Update scores
        window.keoCoState[`team${winner}Score`]++;
        
        // Visual effects
        const winningTeam = document.getElementById(`team${winner}`);
        winningTeam.classList.add('winning');
        
        // Show result
        showMessage(`Đội ${winner} thắng vòng này! 🎉 Sức mạnh: ${Math.round(team1Power)} vs ${Math.round(team2Power)}`);
        
        // Reset for next round
        setTimeout(() => {
            rope.classList.remove('pulling-left', 'pulling-right');
            rope.style.transform = 'translateX(0)';
            winningTeam.classList.remove('winning');
            
            // Reset power
            window.keoCoState.team1Power = 0;
            window.keoCoState.team2Power = 0;
            window.keoCoState.tension = 50;
            
            updatePowerMeter(1);
            updatePowerMeter(2);
            updateTensionBar();
            updateKeoCoDisplay();
            
            // Check if game is over
            window.keoCoState.round++;
            if (window.keoCoState.round > window.keoCoState.maxRounds) {
                endKeoCoGame();
            } else {
                document.querySelector('.game-status').textContent = `Vòng ${window.keoCoState.round}/${window.keoCoState.maxRounds} - Ai sẽ thắng?`;
                buttons.forEach(btn => btn.disabled = false);
                window.keoCoState.isPlaying = false;
            }
        }, 1500);
    }, 2000);
}

function updateTensionBar() {
    const tensionBar = document.getElementById('tension-bar');
    if (tensionBar) {
        const percentage = Math.min(100, Math.max(0, window.keoCoState.tension));
        tensionBar.style.width = `${percentage}%`;
        
        // Change color based on tension
        if (percentage > 80) {
            tensionBar.style.background = 'linear-gradient(90deg, #4CAF50 0%, #FFC107 10%, #F44336 100%)';
        } else if (percentage > 50) {
            tensionBar.style.background = 'linear-gradient(90deg, #4CAF50 0%, #FFC107 50%, #F44336 100%)';
        }
    }
}

function updatePowerMeter(team) {
    const powerMeter = document.getElementById(`power${team}`);
    if (powerMeter) {
        const power = window.keoCoState[`team${team}Power`];
        powerMeter.textContent = `${Math.round(power)}%`;
        powerMeter.style.opacity = power > 0 ? '1' : '0';
    }
}

function startPowerMeter() {
    // Initialize power meters
    updatePowerMeter(1);
    updatePowerMeter(2);
}

function endKeoCoGame() {
    const team1Score = window.keoCoState.team1Score;
    const team2Score = window.keoCoState.team2Score;
    let winner = team1Score > team2Score ? 1 : 2;
    let message = '';
    
    if (team1Score === team2Score) {
        message = 'Hòa! Cả hai đội đều xuất sắc! 🤝';
        winner = 0;
    } else {
        message = `Đội ${winner} thắng chung cuộc! 🏆 (${team1Score}-${team2Score})`;
    }
    
    document.querySelector('.game-status').innerHTML = `
        <div class="winner-message">
            <h3>Kết thúc trò chơi!</h3>
            <p>${message}</p>
            <button class="mini-game-btn" onclick="createKeoCoGame()">Chơi lại</button>
            <button class="mini-game-btn" onclick="showGameSelector()">Chọn trò khác</button>
        </div>
    `;
    
    // Confetti effect
    for (let i = 0; i < 30; i++) {
        createConfetti();
    }
}

function updateKeoCoDisplay() {
    const scores = document.querySelectorAll('.score');
    if (scores.length >= 2) {
        scores[0].textContent = window.keoCoState.team1Score;
        scores[1].textContent = window.keoCoState.team2Score;
    }
}

function createOAnQuanGame() {
    const gameArea = document.getElementById('game-area');
    const board = Array(5).fill(0).map(() => Array(5).fill(0));
    
    // Initialize board with stones (3-7 stones per cell)
    for (let i = 0; i < 5; i++) {
        for (let j = 0; j < 5; j++) {
            board[i][j] = Math.floor(Math.random() * 5) + 3;
        }
    }
    
    let currentPlayer = 1;
    let player1Score = 0;
    let player2Score = 0;
    let selectedCell = null;
    let gameOver = false;
    let moves = 0;
    
    gameArea.innerHTML = `
        <div class="o-an-quan-game">
            <h3>🎯 Trò Chơi Ô Ăn Quan</h3>
            <div class="game-info">
                <div class="current-player">Lượt chơi: Người chơi ${currentPlayer}</div>
                <div class="scores">
                    <div class="player-score">
                        <h4>Người 1</h4>
                        <div class="score-value">${player1Score}</div>
                    </div>
                    <div class="player-score">
                        <h4>Người 2</h4>
                        <div class="score-value">${player2Score}</div>
                    </div>
                </div>
                <div class="game-message" id="game-message">Chọn một ô để bắt đầu!</div>
            </div>
            <div class="game-board" id="game-board"></div>
            <button class="mini-game-btn" onclick="showGameSelector()">Chọn trò khác</button>
        </div>
    `;
    
    // Store game state
    window.oAnQuanState = {
        board,
        currentPlayer,
        player1Score,
        player2Score,
        selectedCell,
        gameOver,
        moves
    };
    
    renderOAnQuanBoard();
}

function renderOAnQuanBoard() {
    const boardElement = document.getElementById('game-board');
    const state = window.oAnQuanState;
    
    boardElement.innerHTML = '';
    
    for (let i = 0; i < 5; i++) {
        for (let j = 0; j < 5; j++) {
            const cell = document.createElement('div');
            cell.className = 'o-an-quan-cell';
            cell.dataset.row = i;
            cell.dataset.col = j;
            
            if (state.board[i][j] === 0) {
                cell.classList.add('empty');
                cell.textContent = '';
            } else {
                cell.textContent = state.board[i][j];
            }
            
            // Highlight selected cell
            if (state.selectedCell && state.selectedCell.row === i && state.selectedCell.col === j) {
                cell.classList.add('selected');
            }
            
            // Highlight valid moves
            if (isValidMove(i, j)) {
                cell.classList.add('valid-move');
            }
            
            cell.onclick = () => handleOAnQuanMove(i, j);
            boardElement.appendChild(cell);
        }
    }
    
    updateGameInfo();
}

function isValidMove(row, col) {
    const state = window.oAnQuanState;
    
    // If no cell selected, all non-empty cells are valid
    if (!state.selectedCell) {
        return state.board[row][col] > 0;
    }
    
    // If cell is selected, only adjacent cells are valid
    const selectedRow = state.selectedCell.row;
    const selectedCol = state.selectedCell.col;
    const rowDiff = Math.abs(row - selectedRow);
    const colDiff = Math.abs(col - selectedCol);
    
    return (rowDiff === 1 && colDiff === 0) || (rowDiff === 0 && colDiff === 1);
}

function handleOAnQuanMove(row, col) {
    const state = window.oAnQuanState;
    
    if (state.gameOver) return;
    
    if (!state.selectedCell) {
        // Select cell
        if (state.board[row][col] > 0) {
            state.selectedCell = { row, col };
            updateGameMessage(`Đã chọn ô (${row + 1}, ${col + 1}). Chọn ô kế tiếp!`);
            renderOAnQuanBoard();
        }
    } else {
        // Make move
        if (isValidMove(row, col)) {
            executeMove(state.selectedCell.row, state.selectedCell.col, row, col);
        } else {
            updateGameMessage('Ô không hợp lệ! Chọn ô kế bên ô đã chọn.');
        }
    }
}

function executeMove(fromRow, fromCol, toRow, toCol) {
    const state = window.oAnQuanState;
    const stones = state.board[fromRow][fromCol];
    
    // Animate stone movement
    animateStoneMovement(fromRow, fromCol, toRow, toCol, stones);
    
    // Update board
    state.board[fromRow][fromCol] = 0;
    state.board[toRow][toCol] += stones;
    
    // Calculate score
    const capturedStones = calculateCapture(toRow, toCol);
    if (capturedStones > 0) {
        state[`player${state.currentPlayer}Score`] += capturedStones;
        updateGameMessage(`Người chơi ${state.currentPlayer} bắt được ${capturedStones} viên sỏi!`);
        
        // Animate captured stones
        setTimeout(() => {
            createStonesAnimation(toRow, toCol, capturedStones);
        }, 500);
    }
    
    // Switch players
    state.currentPlayer = state.currentPlayer === 1 ? 2 : 1;
    state.selectedCell = null;
    state.moves++;
    
    // Check game over
    if (isGameOver()) {
        endOAnQuanGame();
    } else {
        setTimeout(() => {
            renderOAnQuanBoard();
            updateGameMessage(`Lượt của người chơi ${state.currentPlayer}`);
        }, 1000);
    }
}

function calculateCapture(row, col) {
    const state = window.oAnQuanState;
    const stones = state.board[row][col];
    let captured = 0;
    
    // Simple capture rule: if cell has exactly 5 stones, capture them
    if (stones === 5) {
        captured = stones;
        state.board[row][col] = 0;
    }
    
    return captured;
}

function animateStoneMovement(fromRow, fromCol, toRow, toCol, stones) {
    const fromCell = document.querySelector(`[data-row="${fromRow}"][data-col="${fromCol}"]`);
    const toCell = document.querySelector(`[data-row="${toRow}"][data-col="${toCol}"]`);
    
    // Create moving stone animation
    for (let i = 0; i < Math.min(stones, 5); i++) {
        setTimeout(() => {
            const stone = document.createElement('div');
            stone.className = 'stones-animation';
            stone.style.left = `${Math.random() * 60 + 10}px`;
            stone.style.top = `${Math.random() * 60 + 10}px`;
            
            fromCell.appendChild(stone);
            
            setTimeout(() => {
                stone.remove();
            }, 500);
        }, i * 100);
    }
}

function createStonesAnimation(row, col, count) {
    const cell = document.querySelector(`[data-row="${row}"][data-col="${col}"]`);
    
    for (let i = 0; i < Math.min(count, 3); i++) {
        const stone = document.createElement('div');
        stone.className = 'stones-animation';
        stone.style.background = '#ff6b6b';
        stone.style.left = `${Math.random() * 60 + 10}px`;
        stone.style.top = `${Math.random() * 60 + 10}px`;
        
        cell.appendChild(stone);
        
        setTimeout(() => {
            stone.remove();
        }, 800);
    }
}

function isGameOver() {
    const state = window.oAnQuanState;
    
    // Check if all cells are empty or game has gone on too long
    const totalStones = state.board.flat().reduce((sum, stones) => sum + stones, 0);
    return totalStones === 0 || state.moves > 50;
}

function endOAnQuanGame() {
    const state = window.oAnQuanState;
    const winner = state.player1Score > state.player2Score ? 1 : 
                   state.player2Score > state.player1Score ? 2 : 0;
    
    let message = '';
    if (winner === 0) {
        message = 'Hòa! Cả hai người chơi đều xuất sắc! 🤝';
    } else {
        message = `Người chơi ${winner} thắng! 🏆 (${state.player1Score}-${state.player2Score})`;
    }
    
    updateGameMessage(message);
    
    // Show game over UI
    setTimeout(() => {
        document.querySelector('.game-message').innerHTML = `
            <div class="winner-message">
                <h3>Kết thúc trò chơi!</h3>
                <p>${message}</p>
                <button class="mini-game-btn" onclick="createOAnQuanGame()">Chơi lại</button>
                <button class="mini-game-btn" onclick="showGameSelector()">Chọn trò khác</button>
            </div>
        `;
        
        // Confetti effect
        for (let i = 0; i < 20; i++) {
            createConfetti();
        }
    }, 1500);
}

function updateGameInfo() {
    const state = window.oAnQuanState;
    document.querySelector('.current-player').textContent = `Lượt chơi: Người chơi ${state.currentPlayer}`;
    
    const scores = document.querySelectorAll('.score-value');
    if (scores.length >= 2) {
        scores[0].textContent = state.player1Score;
        scores[1].textContent = state.player2Score;
    }
}

function updateGameMessage(message) {
    const messageEl = document.getElementById('game-message');
    if (messageEl) {
        messageEl.textContent = message;
    }
}

function createNhayDayGame() {
    const gameArea = document.getElementById('game-area');
    let jumpCount = 0;
    let isJumping = false;
    let combo = 0;
    let bestCombo = 0;
    let speed = 1;
    let gameMode = 'free'; // 'free', 'timed', 'combo'
    let timeLeft = 30;
    let gameActive = false;
    
    gameArea.innerHTML = `
        <div class="nhay-day-game">
            <h3>🦘 Trò Chơi Nhảy Dây</h3>
            <div class="game-stats">
                <div class="stat-item">
                    <div class="stat-value" id="jump-count">${jumpCount}</div>
                    <div class="stat-label">Lần nhảy</div>
                </div>
                <div class="stat-item">
                    <div class="stat-value" id="combo-count">${combo}</div>
                    <div class="stat-label">Combo</div>
                </div>
                <div class="stat-item">
                    <div class="stat-value" id="best-combo">${bestCombo}</div>
                    <div class="stat-label">Combo cao nhất</div>
                </div>
                <div class="stat-item" id="time-stat" style="display: none;">
                    <div class="stat-value" id="time-left">${timeLeft}</div>
                    <div class="stat-label">Thời gian</div>
                </div>
            </div>
            <div class="jump-area" id="jump-area">
                <div class="rope-line" id="rope-line"></div>
                <div class="jumper" id="jumper">🏃‍♀️</div>
                <div class="combo-indicator" id="combo-indicator"></div>
            </div>
            <div class="speed-indicator">
                <div class="speed-bar" id="speed-bar"></div>
            </div>
            <div class="game-controls">
                <button class="jump-button" onclick="performJump()" id="jump-btn">Nhảy!</button>
                <div class="mode-selector">
                    <button class="mini-game-btn" onclick="setGameMode('free')" id="free-mode">Tự do</button>
                    <button class="mini-game-btn" onclick="setGameMode('timed')" id="timed-mode">Thời gian</button>
                    <button class="mini-game-btn" onclick="setGameMode('combo')" id="combo-mode">Combo</button>
                </div>
                <button class="mini-game-btn" onclick="showGameSelector()">Chọn trò khác</button>
            </div>
        </div>
    `;
    
    window.nhayDayState = { 
        jumpCount, 
        isJumping, 
        combo, 
        bestCombo, 
        speed, 
        gameMode, 
        timeLeft, 
        gameActive,
        ropeSpinning: false
    };
    
    setGameMode('free');
    startRopeAnimation();
}

function setGameMode(mode) {
    const state = window.nhayDayState;
    state.gameMode = mode;
    state.gameActive = false;
    state.jumpCount = 0;
    state.combo = 0;
    state.timeLeft = 30;
    
    // Update mode buttons
    document.querySelectorAll('.mode-selector .mini-game-btn').forEach(btn => {
        btn.style.background = '#666';
    });
    document.getElementById(`${mode}-mode`).style.background = '#4ecdc4';
    
    // Show/hide time stat
    const timeStat = document.getElementById('time-stat');
    if (mode === 'timed') {
        timeStat.style.display = 'block';
    } else {
        timeStat.style.display = 'none';
    }
    
    updateNhayDayDisplay();
    
    if (mode === 'timed') {
        startTimedMode();
    }
}

function startTimedMode() {
    const state = window.nhayDayState;
    state.gameActive = true;
    state.timeLeft = 30;
    
    const timer = setInterval(() => {
        state.timeLeft--;
        updateNhayDayDisplay();
        
        if (state.timeLeft <= 0) {
            clearInterval(timer);
            endTimedMode();
        }
    }, 1000);
}

function endTimedMode() {
    const state = window.nhayDayState;
    state.gameActive = false;
    
    let message = `Hết thời gian! Bạn đã nhảy ${state.jumpCount} lần!`;
    if (state.jumpCount > 20) {
        message += ' Xuất sắc! 🌟';
    } else if (state.jumpCount > 10) {
        message += ' Tốt lắm! 👍';
    }
    
    showMessage(message);
    
    // Confetti for good score
    if (state.jumpCount > 15) {
        for (let i = 0; i < 15; i++) {
            createConfetti();
        }
    }
}

function performJump() {
    const state = window.nhayDayState;
    
    if (state.isJumping || (state.gameMode === 'timed' && !state.gameActive)) return;
    
    state.isJumping = true;
    state.jumpCount++;
    
    const jumper = document.getElementById('jumper');
    const ropeLine = document.getElementById('rope-line');
    
    // Jump animation
    jumper.classList.add('jumping');
    
    // Rope spinning effect
    ropeLine.classList.add('spinning');
    state.ropeSpinning = true;
    
    // Increase combo
    state.combo++;
    if (state.combo > state.bestCombo) {
        state.bestCombo = state.combo;
    }
    
    // Increase speed
    state.speed = Math.min(3, state.speed + 0.1);
    updateSpeedBar();
    
    // Show combo indicator
    if (state.combo > 1) {
        showComboIndicator(state.combo);
    }
    
    setTimeout(() => {
        jumper.classList.remove('jumping');
        ropeLine.classList.remove('spinning');
        state.ropeSpinning = false;
        state.isJumping = false;
        
        updateNhayDayDisplay();
        
        // Random encouragement
        const messages = [
            'Tuyệt vời! 🎉',
            'Tiếp tục! 💪',
            'Tốt lắm! ⭐',
            'Xuất sắc! 🌟',
            'Cố lên! 🚀',
            'Tuyệt vời! 🎊',
            'Giỏi quá! 🏆'
        ];
        
        if (state.combo > 5) {
            showMessage(`Combo x${state.combo}! 🔥`);
        } else {
            showMessage(messages[Math.floor(Math.random() * messages.length)]);
        }
    }, 600);
}

function showComboIndicator(combo) {
    const indicator = document.getElementById('combo-indicator');
    indicator.textContent = `Combo x${combo}!`;
    indicator.classList.add('show');
    
    setTimeout(() => {
        indicator.classList.remove('show');
    }, 1000);
}

function updateSpeedBar() {
    const speedBar = document.getElementById('speed-bar');
    if (speedBar) {
        const percentage = Math.min(100, (window.nhayDayState.speed / 3) * 100);
        speedBar.style.width = `${percentage}%`;
    }
}

function updateNhayDayDisplay() {
    const state = window.nhayDayState;
    
    document.getElementById('jump-count').textContent = state.jumpCount;
    document.getElementById('combo-count').textContent = state.combo;
    document.getElementById('best-combo').textContent = state.bestCombo;
    document.getElementById('time-left').textContent = state.timeLeft;
}

function startRopeAnimation() {
    // Continuous rope animation
    setInterval(() => {
        const state = window.nhayDayState;
        if (!state.ropeSpinning && state.gameActive) {
            const ropeLine = document.getElementById('rope-line');
            ropeLine.classList.add('spinning');
            
            setTimeout(() => {
                ropeLine.classList.remove('spinning');
            }, 300);
        }
    }, 1000 / window.nhayDayState.speed);
}

// Bắn Bi Game
function createBanhDaGame() {
    const gameArea = document.getElementById('game-area');
    let score = 0;
    let shots = 10;
    let targetX = 50;
    let targetY = 50;
    
    gameArea.innerHTML = `
        <div class="banh-da-game">
            <h3>⚽ Trò Chơi Bắn Bi</h3>
            <div class="game-stats">
                <div class="stat-item">
                    <div class="stat-value" id="shots-left">${shots}</div>
                    <div class="stat-label">Lần bắn</div>
                </div>
                <div class="stat-item">
                    <div class="stat-value" id="score-display">${score}</div>
                    <div class="stat-label">Điểm</div>
                </div>
            </div>
            <div class="shooting-area" id="shooting-area">
                <div class="target" id="target" style="left: ${targetX}%; top: ${targetY}%;">🎯</div>
                <div class="shooter" id="shooter">🏹</div>
            </div>
            <div class="aim-line" id="aim-line"></div>
            <div class="game-controls">
                <button class="shoot-button" onclick="shootBall()">Bắn!</button>
                <button class="mini-game-btn" onclick="showGameSelector()">Chọn trò khác</button>
            </div>
        </div>
    `;
    
    window.banhDaState = { score, shots, targetX, targetY };
    startTargetMovement();
}

function shootBall() {
    const state = window.banhDaState;
    if (state.shots <= 0) return;
    
    state.shots--;
    
    const shooter = document.getElementById('shooter');
    const target = document.getElementById('target');
    const shootingArea = document.getElementById('shooting-area');
    
    // Create ball projectile
    const ball = document.createElement('div');
    ball.className = 'projectile';
    ball.style.cssText = `
        position: absolute;
        width: 20px;
        height: 20px;
        background: radial-gradient(circle, #fff 30%, #666 70%);
        border-radius: 50%;
        left: 50%;
        bottom: 20px;
        transform: translateX(-50%);
        z-index: 10;
        transition: all 0.5s ease;
    `;
    
    shootingArea.appendChild(ball);
    
    // Calculate target position
    const targetRect = target.getBoundingClientRect();
    const areaRect = shootingArea.getBoundingClientRect();
    const targetX = ((targetRect.left - areaRect.left) / areaRect.width) * 100;
    const targetY = ((targetRect.top - areaRect.top) / areaRect.height) * 100;
    
    // Animate ball movement
    setTimeout(() => {
        ball.style.left = `${targetX}%`;
        ball.style.bottom = `${100 - targetY}%`;
        
        // Check hit
        setTimeout(() => {
            const hit = Math.abs(targetX - state.targetX) < 10 && Math.abs(targetY - state.targetY) < 10;
            
            if (hit) {
                state.score += 10;
                showMessage('Trúng đích! +10 điểm 🎯');
                target.style.animation = 'pulse 0.5s ease-in-out';
                setTimeout(() => target.style.animation = '', 500);
                
                // Move target to new position
                moveTarget();
            } else {
                showMessage('Trượt rồi! Thử lại nhé 😅');
            }
            
            ball.remove();
            updateBanhDaDisplay();
            
            if (state.shots <= 0) {
                endBanhDaGame();
            }
        }, 500);
    }, 50);
}

function moveTarget() {
    const state = window.banhDaState;
    state.targetX = Math.random() * 70 + 15;
    state.targetY = Math.random() * 60 + 20;
    
    const target = document.getElementById('target');
    target.style.left = `${state.targetX}%`;
    target.style.top = `${state.targetY}%`;
}

function startTargetMovement() {
    setInterval(() => {
        if (window.banhDaState && window.banhDaState.shots > 0) {
            moveTarget();
        }
    }, 3000);
}

function updateBanhDaDisplay() {
    const state = window.banhDaState;
    document.getElementById('shots-left').textContent = state.shots;
    document.getElementById('score-display').textContent = state.score;
}

function endBanhDaGame() {
    const state = window.banhDaState;
    let message = `Kết thúc! Điểm số: ${state.score}`;
    
    if (state.score >= 80) {
        message += ' Xuất sắc! 🏆';
    } else if (state.score >= 50) {
        message += ' Tốt lắm! 👍';
    } else {
        message += ' Cố gắng hơn nhé! 💪';
    }
    
    showMessage(message);
    
    setTimeout(() => {
        document.querySelector('.game-controls').innerHTML = `
            <button class="mini-game-btn" onclick="createBanhDaGame()">Chơi lại</button>
            <button class="mini-game-btn" onclick="showGameSelector()">Chọn trò khác</button>
        `;
        
        if (state.score >= 60) {
            for (let i = 0; i < 10; i++) {
                createConfetti();
            }
        }
    }, 2000);
}

// Bắn Đung Game
function createBanhDungGame() {
    const gameArea = document.getElementById('game-area');
    let score = 0;
    let level = 1;
    let targets = [];
    
    // Create targets
    for (let i = 0; i < 5; i++) {
        targets.push({
            id: i,
            x: Math.random() * 80 + 10,
            y: Math.random() * 60 + 20,
            active: true,
            size: 40
        });
    }
    
    gameArea.innerHTML = `
        <div class="banh-dung-game">
            <h3>🏓 Trò Chơi Bắn Đung</h3>
            <div class="game-stats">
                <div class="stat-item">
                    <div class="stat-value" id="level-display">${level}</div>
                    <div class="stat-label">Cấp độ</div>
                </div>
                <div class="stat-item">
                    <div class="stat-value" id="dung-score">${score}</div>
                    <div class="stat-label">Điểm</div>
                </div>
                <div class="stat-item">
                    <div class="stat-value" id="targets-left">${targets.filter(t => t.active).length}</div>
                    <div class="stat-label">Mục tiêu</div>
                </div>
            </div>
            <div class="dung-area" id="dung-area">
                <div class="crosshair" id="crosshair">🎯</div>
            </div>
            <div class="game-controls">
                <button class="shoot-button" onclick="shootDung()">Bắn Đung!</button>
                <button class="mini-game-btn" onclick="showGameSelector()">Chọn trò khác</button>
            </div>
        </div>
    `;
    
    window.banhDungState = { score, level, targets };
    renderDungTargets();
}

function renderDungTargets() {
    const state = window.banhDungState;
    const area = document.getElementById('dung-area');
    
    // Clear existing targets
    area.querySelectorAll('.dung-target').forEach(target => target.remove());
    
    state.targets.forEach(target => {
        if (target.active) {
            const targetEl = document.createElement('div');
            targetEl.className = 'dung-target';
            targetEl.id = `target-${target.id}`;
            targetEl.style.cssText = `
                position: absolute;
                width: ${target.size}px;
                height: ${target.size}px;
                background: radial-gradient(circle, #ff6b6b 0%, #ee5a52 100%);
                border-radius: 50%;
                left: ${target.x}%;
                top: ${target.y}%;
                cursor: pointer;
                border: 3px solid #fff;
                box-shadow: 0 4px 8px rgba(0,0,0,0.3);
                transition: all 0.3s ease;
                animation: pulse 2s infinite;
            `;
            targetEl.onclick = () => hitDungTarget(target.id);
            area.appendChild(targetEl);
        }
    });
    
    updateDungDisplay();
}

function hitDungTarget(targetId) {
    const state = window.banhDungState;
    const target = state.targets.find(t => t.id === targetId);
    
    if (!target || !target.active) return;
    
    target.active = false;
    state.score += 10 * state.level;
    
    const targetEl = document.getElementById(`target-${targetId}`);
    targetEl.style.animation = 'none';
    targetEl.style.transform = 'scale(1.5)';
    targetEl.style.opacity = '0';
    
    showMessage(`Trúng! +${10 * state.level} điểm 🎯`);
    
    setTimeout(() => {
        targetEl.remove();
        
        // Check level complete
        const activeTargets = state.targets.filter(t => t.active);
        if (activeTargets.length === 0) {
            nextDungLevel();
        }
        
        updateDungDisplay();
    }, 300);
}

function shootDung() {
    const crosshair = document.getElementById('crosshair');
    crosshair.style.animation = 'none';
    
    setTimeout(() => {
        crosshair.style.animation = 'pulse 0.3s ease-in-out';
    }, 10);
    
    showMessage('Nhấn vào mục tiêu để bắn!');
}

function nextDungLevel() {
    const state = window.banhDungState;
    state.level++;
    
    // Create new targets
    state.targets = [];
    for (let i = 0; i < Math.min(8, 3 + state.level); i++) {
        state.targets.push({
            id: i,
            x: Math.random() * 80 + 10,
            y: Math.random() * 60 + 20,
            active: true,
            size: Math.max(25, 50 - state.level * 2)
        });
    }
    
    showMessage(`Cấp độ ${state.level}! Mục tiêu nhỏ hơn và nhiều hơn!`);
    
    setTimeout(() => {
        renderDungTargets();
    }, 1500);
}

function updateDungDisplay() {
    const state = window.banhDungState;
    document.getElementById('level-display').textContent = state.level;
    document.getElementById('dung-score').textContent = state.score;
    document.getElementById('targets-left').textContent = state.targets.filter(t => t.active).length;
}

// Thả Chim Game
function createThoChimGame() {
    const gameArea = document.getElementById('game-area');
    let score = 0;
    let timeLeft = 60;
    let gameActive = true;
    let chimCount = 0;
    
    gameArea.innerHTML = `
        <div class="tho-chim-game">
            <h3>🕊️ Trò Chơi Thả Chim</h3>
            <div class="game-stats">
                <div class="stat-item">
                    <div class="stat-value" id="chim-score">${score}</div>
                    <div class="stat-label">Điểm</div>
                </div>
                <div class="stat-item">
                    <div class="stat-value" id="chim-time">${timeLeft}</div>
                    <div class="stat-label">Thời gian</div>
                </div>
                <div class="stat-item">
                    <div class="stat-value" id="chim-count">${chimCount}</div>
                    <div class="stat-label">Chim đã thả</div>
                </div>
            </div>
            <div class="chim-area" id="chim-area">
                <div class="sky"></div>
                <div class="ground"></div>
            </div>
            <div class="game-controls">
                <button class="tho-button" onclick="thoChim()">Thả Chim!</button>
                <button class="mini-game-btn" onclick="showGameSelector()">Chọn trò khác</button>
            </div>
        </div>
    `;
    
    window.thoChimState = { score, timeLeft, gameActive, chimCount };
    
    // Start timer
    const timer = setInterval(() => {
        if (window.thoChimState.gameActive) {
            window.thoChimState.timeLeft--;
            updateThoChimDisplay();
            
            if (window.thoChimState.timeLeft <= 0) {
                clearInterval(timer);
                endThoChimGame();
            }
        }
    }, 1000);
    
    // Auto spawn chim
    setInterval(() => {
        if (window.thoChimState.gameActive) {
            spawnRandomChim();
        }
    }, 2000);
}

function thoChim() {
    const state = window.thoChimState;
    if (!state.gameActive) return;
    
    state.chimCount++;
    
    // Create chim
    const chimArea = document.getElementById('chim-area');
    const chim = document.createElement('div');
    chim.className = 'chim';
    chim.innerHTML = '🕊️';
    chim.style.cssText = `
        position: absolute;
        font-size: 2rem;
        left: 50%;
        top: 20%;
        transform: translateX(-50%);
        animation: chimFly 3s ease-in-out forwards;
        z-index: 10;
    `;
    
    chimArea.appendChild(chim);
    
    // Calculate landing position and score
    setTimeout(() => {
        const landingX = Math.random() * 80 + 10;
        const landingY = Math.random() * 30 + 60;
        
        chim.style.left = `${landingX}%`;
        chim.style.top = `${landingY}%`;
        chim.style.animation = 'chimLand 1s ease-out forwards';
        
        // Calculate score based on landing position
        const distanceFromCenter = Math.abs(landingX - 50);
        const points = Math.max(1, Math.round(10 - distanceFromCenter / 5));
        state.score += points;
        
        showMessage(`Chim đã hạ cánh! +${points} điểm`);
        
        setTimeout(() => {
            chim.remove();
            updateThoChimDisplay();
        }, 1000);
    }, 2000);
}

function spawnRandomChim() {
    const chimArea = document.getElementById('chim-area');
    const chim = document.createElement('div');
    chim.className = 'random-chim';
    chim.innerHTML = '🐦';
    chim.style.cssText = `
        position: absolute;
        font-size: 1.5rem;
        left: ${Math.random() * 90 + 5}%;
        top: ${Math.random() * 40 + 10}%;
        animation: chimFloat 4s ease-in-out infinite;
        opacity: 0.7;
    `;
    
    chim.onclick = () => {
        chim.remove();
        window.thoChimState.score += 5;
        showMessage('Bắt được chim bay! +5 điểm');
        updateThoChimDisplay();
    };
    
    chimArea.appendChild(chim);
    
    setTimeout(() => {
        if (chim.parentNode) {
            chim.remove();
        }
    }, 4000);
}

function updateThoChimDisplay() {
    const state = window.thoChimState;
    document.getElementById('chim-score').textContent = state.score;
    document.getElementById('chim-time').textContent = state.timeLeft;
    document.getElementById('chim-count').textContent = state.chimCount;
}

function endThoChimGame() {
    const state = window.thoChimState;
    state.gameActive = false;
    
    let message = `Hết thời gian! Điểm: ${state.score}, Chim đã thả: ${state.chimCount}`;
    if (state.score >= 100) {
        message += ' Xuất sắc! 🏆';
    } else if (state.score >= 50) {
        message += ' Tốt lắm! 👍';
    }
    
    showMessage(message);
    
    setTimeout(() => {
        document.querySelector('.game-controls').innerHTML = `
            <button class="mini-game-btn" onclick="createThoChimGame()">Chơi lại</button>
            <button class="mini-game-btn" onclick="showGameSelector()">Chọn trò khác</button>
        `;
        
        if (state.score >= 80) {
            for (let i = 0; i < 15; i++) {
                createConfetti();
            }
        }
    }, 2000);
}

// Quiz System
const quizQuestions = [
    {
        question: "Trò chơi nào được chơi nhiều nhất vào những buổi chiều hè ở làng quê?",
        options: ["Kéo co", "Ô ăn quan", "Nhảy dây", "Cả ba trò trên"],
        correct: 3,
        explanation: "Tất cả ba trò chơi này đều rất phổ biến trong những buổi chiều hè ở làng quê Việt Nam!"
    },
    {
        question: "Trong trò chơi 'Ô ăn quan', người chơi sử dụng vật gì để chơi?",
        options: ["Những viên sỏi", "Những viên bi", "Những chiếc lá", "Những viên đá nhỏ"],
        correct: 0,
        explanation: "Trò chơi ô ăn quan sử dụng những viên sỏi nhỏ được đặt trong các ô đất!"
    },
    {
        question: "Tiếng kêu nào thường nghe thấy khi chơi trò 'Bắn đung'?",
        options: ["Tiếng 'đung'", "Tiếng 'tách'", "Tiếng 'bụp'", "Tiếng 'tạch'"],
        correct: 2,
        explanation: "Tiếng 'bụp' là âm thanh đặc trưng khi viên đung va chạm vào nhau!"
    },
    {
        question: "Mùa nào trong năm trẻ em thường chơi nhiều trò chơi ngoài trời nhất?",
        options: ["Mùa xuân", "Mùa hè", "Mùa thu", "Mùa đông"],
        correct: 1,
        explanation: "Mùa hè với thời tiết nắng đẹp là thời gian lý tưởng để trẻ em chơi các trò chơi ngoài trời!"
    },
    {
        question: "Trò chơi 'Thả chim' thường được chơi ở đâu?",
        options: ["Trong nhà", "Ngoài sân", "Bên bờ sông", "Trên cánh đồng"],
        correct: 2,
        explanation: "Thả chim thường được chơi bên bờ sông hoặc nơi có không gian rộng rãi!"
    },
    {
        question: "Vật dụng nào không cần thiết để chơi trò 'Nhảy dây'?",
        options: ["Sợi dây", "Đôi chân", "Âm nhạc", "Không gian rộng"],
        correct: 2,
        explanation: "Nhảy dây chỉ cần sợi dây, đôi chân và không gian rộng. Âm nhạc chỉ là thêm thôi!"
    },
    {
        question: "Trong trò 'Bắn bi', mục tiêu chính là gì?",
        options: ["Bắn trúng bi của đối thủ", "Bắn bi vào lỗ", "Bắn bi xa nhất", "Cả A và B"],
        correct: 3,
        explanation: "Bắn bi có nhiều cách chơi, bao gồm bắn trúng bi đối thủ và bắn bi vào lỗ!"
    },
    {
        question: "Thời gian nào trong ngày trẻ em thường tụ tập chơi trò chơi nhiều nhất?",
        options: ["Sáng sớm", "Trưa", "Chiều tối", "Tối muộn"],
        correct: 2,
        explanation: "Chiều tối sau khi học xong và trước khi ăn cơm là thời gian vàng để chơi!"
    },
    {
        question: "Trò chơi nào giúp rèn luyện sự khéo léo và nhịp điệu?",
        options: ["Kéo co", "Bắn đung", "Nhảy dây", "Ô ăn quan"],
        correct: 2,
        explanation: "Nhảy dây đòi hỏi sự khéo léo của đôi chân và cảm nhận nhịp điệu rất tốt!"
    },
    {
        question: "Ký ức nào thường gắn liền với những trò chơi tuổi thơ vùng quê?",
        options: ["Tiếng cười vang vọng", "Bóng chiều tà", "Mùi cỏ thơm", "Tất cả những điều trên"],
        correct: 3,
        explanation: "Tất cả những ký ức này đều tạo nên bức tranh đẹp đẽ về tuổi thơ vùng quê!"
    }
];

let quizState = {
    currentQuestion: 0,
    score: 0,
    timeLeft: 60,
    timer: null,
    correctAnswers: 0,
    startTime: null
};

function startQuiz() {
    // Reset quiz state
    quizState.currentQuestion = 0;
    quizState.score = 0;
    quizState.timeLeft = 60;
    quizState.correctAnswers = 0;
    quizState.startTime = Date.now();
    
    // Show quiz game, hide start screen
    document.getElementById('quiz-start').style.display = 'none';
    document.getElementById('quiz-game').style.display = 'block';
    document.getElementById('quiz-result').style.display = 'none';
    
    // Start timer
    startQuizTimer();
    
    // Show first question
    showQuestion();
}

function startQuizTimer() {
    quizState.timer = setInterval(() => {
        quizState.timeLeft--;
        document.getElementById('timer-text').textContent = quizState.timeLeft;
        
        if (quizState.timeLeft <= 0) {
            endQuiz();
        }
    }, 1000);
}

function showQuestion() {
    const question = quizQuestions[quizState.currentQuestion];
    const questionElement = document.getElementById('question-text');
    const optionsElement = document.getElementById('quiz-options');
    
    // Update progress
    const progress = ((quizState.currentQuestion + 1) / quizQuestions.length) * 100;
    document.getElementById('progress-fill').style.width = `${progress}%`;
    document.getElementById('progress-text').textContent = `${quizState.currentQuestion + 1}/${quizQuestions.length}`;
    
    // Show question
    questionElement.textContent = question.question;
    
    // Clear and add options
    optionsElement.innerHTML = '';
    question.options.forEach((option, index) => {
        const optionElement = document.createElement('div');
        optionElement.className = 'quiz-option';
        optionElement.textContent = option;
        optionElement.onclick = () => selectAnswer(index);
        optionsElement.appendChild(optionElement);
    });
    
    // Hide feedback
    document.getElementById('quiz-feedback').style.display = 'none';
}

function selectAnswer(selectedIndex) {
    const question = quizQuestions[quizState.currentQuestion];
    const options = document.querySelectorAll('.quiz-option');
    
    // Disable all options
    options.forEach(option => option.style.pointerEvents = 'none');
    
    // Mark selected option
    options[selectedIndex].classList.add('selected');
    
    // Check if correct
    if (selectedIndex === question.correct) {
        options[selectedIndex].classList.add('correct');
        quizState.score += 10;
        quizState.correctAnswers++;
        
        // Bonus points for quick answers
        if (quizState.timeLeft > 50) {
            quizState.score += 5;
        }
        
        showFeedback(true, question.explanation);
    } else {
        options[selectedIndex].classList.add('incorrect');
        options[question.correct].classList.add('correct');
        showFeedback(false, question.explanation);
    }
    
    // Update score display
    document.getElementById('score-text').textContent = quizState.score;
}

function showFeedback(isCorrect, explanation) {
    const feedbackElement = document.getElementById('feedback-content');
    const feedbackContainer = document.getElementById('quiz-feedback');
    
    feedbackElement.innerHTML = `
        <div class="feedback-result ${isCorrect ? 'correct' : 'incorrect'}">
            <h4>${isCorrect ? '✅ Chính xác!' : '❌ Sai rồi!'}</h4>
            <p>${explanation}</p>
        </div>
    `;
    
    feedbackContainer.style.display = 'block';
}

function nextQuestion() {
    quizState.currentQuestion++;
    
    if (quizState.currentQuestion >= quizQuestions.length) {
        endQuiz();
    } else {
        showQuestion();
    }
}

function endQuiz() {
    // Clear timer
    if (quizState.timer) {
        clearInterval(quizState.timer);
    }
    
    // Calculate time taken
    const timeTaken = Math.round((Date.now() - quizState.startTime) / 1000);
    
    // Hide game, show result
    document.getElementById('quiz-game').style.display = 'none';
    document.getElementById('quiz-result').style.display = 'block';
    
    // Update result display
    document.getElementById('final-score').textContent = `${quizState.score}/100`;
    document.getElementById('correct-answers').textContent = `${quizState.correctAnswers}/10`;
    document.getElementById('time-taken').textContent = `${timeTaken}s`;
    
    // Show result message
    let message = '';
    const percentage = (quizState.correctAnswers / quizQuestions.length) * 100;
    
    if (percentage >= 90) {
        message = '🎉 Xuất sắc! Bạn thực sự hiểu rõ về tuổi thơ vùng quê! Bạn xứng đáng được gọi là "chuyên gia ký ức tuổi thơ"!';
    } else if (percentage >= 70) {
        message = '👏 Tốt lắm! Bạn có những ký ức đẹp về tuổi thơ vùng quê. Hãy tiếp tục khám phá thêm nhé!';
    } else if (percentage >= 50) {
        message = '👍 Không tệ! Bạn đã nhớ được một số điều về tuổi thơ. Có thể bạn cần ôn lại thêm một chút!';
    } else {
        message = '💪 Đừng buồn! Có lẽ bạn cần về quê thăm lại để hồi tưởng những ký ức tuổi thơ đẹp đẽ!';
    }
    
    document.getElementById('result-message').textContent = message;
    
    // Confetti for good scores
    if (percentage >= 70) {
        for (let i = 0; i < 20; i++) {
            setTimeout(() => createConfetti(), i * 100);
        }
    }
}

// Photo Gallery Filter
function filterPhotos(category) {
    const photos = document.querySelectorAll('.photo-item');
    const buttons = document.querySelectorAll('.category-btn');
    
    // Update active button
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    // Filter photos
    photos.forEach(photo => {
        if (category === 'all' || photo.dataset.category === category) {
            photo.style.display = 'block';
            photo.style.animation = 'fadeIn 0.5s ease-in-out';
        } else {
            photo.style.display = 'none';
        }
    });
}

function showMessage(message) {
    // Create temporary message element
    const messageEl = document.createElement('div');
    messageEl.textContent = message;
    messageEl.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: #4ecdc4;
        color: white;
        padding: 15px 25px;
        border-radius: 25px;
        font-weight: 600;
        z-index: 10000;
        animation: fadeInUp 0.5s ease-out;
    `;
    
    document.body.appendChild(messageEl);
    
    setTimeout(() => {
        messageEl.remove();
    }, 2000);
}

// Scroll animations
function handleScrollAnimations() {
    const elements = document.querySelectorAll('.game-card, .memory-card, .story-card');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
}

// Initialize scroll animations
document.addEventListener('DOMContentLoaded', () => {
    // Set initial state for animated elements
    const animatedElements = document.querySelectorAll('.game-card, .memory-card');
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    // Add scroll listener
    window.addEventListener('scroll', handleScrollAnimations);
    
    // Trigger initial animation check
    handleScrollAnimations();
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    const rate = scrolled * -0.5;
    
    if (hero) {
        hero.style.transform = `translateY(${rate}px)`;
    }
});

// Add floating animation to elements
function addFloatingAnimation() {
    const floatingElements = document.querySelectorAll('.floating-element');
    
    floatingElements.forEach((element, index) => {
        const delay = index * 1.5;
        element.style.animationDelay = `${delay}s`;
    });
}

// Initialize all animations
document.addEventListener('DOMContentLoaded', () => {
    addFloatingAnimation();
    
    // Add click effects to buttons
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.5);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s linear;
                pointer-events: none;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
    
    // Add CSS for ripple animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
});

// Add typing effect to hero title
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Initialize typing effect when page loads
document.addEventListener('DOMContentLoaded', () => {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        setTimeout(() => {
            typeWriter(heroTitle, originalText, 80);
        }, 1000);
    }
});

// Add sound effects (optional - requires audio files)
function playSound(soundName) {
    // This would require actual audio files
    // const audio = new Audio(`sounds/${soundName}.mp3`);
    // audio.play().catch(e => console.log('Audio play failed:', e));
}

// Add keyboard shortcuts
document.addEventListener('keydown', (e) => {
    switch(e.key) {
        case 'ArrowLeft':
            if (document.querySelector('.story-card.active')) {
                changeStory(-1);
            }
            break;
        case 'ArrowRight':
            if (document.querySelector('.story-card.active')) {
                changeStory(1);
            }
            break;
        case ' ':
            e.preventDefault();
            if (document.querySelector('.jump-button')) {
                performJump();
            }
            break;
    }
});

// Add loading animation
window.addEventListener('load', () => {
    const loader = document.querySelector('.loading');
    if (loader) {
        loader.style.display = 'none';
    }
});

// Add Easter eggs
let clickCount = 0;
document.querySelector('.logo h1').addEventListener('click', () => {
    clickCount++;
    if (clickCount === 5) {
        showMessage('Bạn đã tìm thấy bí mật! 🎊');
        
        // Add confetti effect
        for (let i = 0; i < 50; i++) {
            createConfetti();
        }
        clickCount = 0;
    }
});

function createConfetti() {
    const confetti = document.createElement('div');
    confetti.style.cssText = `
        position: fixed;
        width: 10px;
        height: 10px;
        background: ${['#ff6b6b', '#4ecdc4', '#45b7b8', '#96ceb4', '#feca57'][Math.floor(Math.random() * 5)]};
        left: ${Math.random() * 100}vw;
        top: -10px;
        z-index: 10000;
        animation: confettiFall 3s linear forwards;
    `;
    
    document.body.appendChild(confetti);
    
    setTimeout(() => {
        confetti.remove();
    }, 3000);
}

// Add confetti animation
const confettiStyle = document.createElement('style');
confettiStyle.textContent = `
    @keyframes confettiFall {
        to {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(confettiStyle);

/**
         * Tic Tac Toe Game Controller
         * Manages board state, turn switching, win/draw evaluation, and UI updates.
         */
        document.addEventListener('DOMContentLoaded', () => {
            // Winning combinations (rows, columns, diagonals)
            const WINNING_COMBINATIONS = [
                [0, 1, 2], // Top row
                [3, 4, 5], // Middle row
                [6, 7, 8], // Bottom row
                [0, 3, 6], // Left column
                [1, 4, 7], // Center column
                [2, 5, 8], // Right column
                [0, 4, 8], // Main diagonal
                [2, 4, 6]  // Anti-diagonal
            ];
 
            // Game State
            let boardState = Array(9).fill('');
            let currentPlayer = 'X';
            let gameActive = true;
            let scores = { X: 0, O: 0, draws: 0 };
 
            // DOM References
            const cells = document.querySelectorAll('.cell');
            const statusBanner = document.getElementById('status-banner');
            const scoreXEl = document.getElementById('score-x');
            const scoreOEl = document.getElementById('score-o');
            const scoreDrawsEl = document.getElementById('score-draws');
            const restartBtn = document.getElementById('restart-btn');
            const resetScoresBtn = document.getElementById('reset-scores-btn');
 
            /**
             * Updates the status banner with current turn or game result
             * @param {string} message - Text to display
             * @param {string} stateClass - 'turn-x' | 'turn-o' | 'win' | 'draw'
             */
            function updateStatus(message, stateClass) {
                statusBanner.textContent = message;
                statusBanner.className = `status-banner ${stateClass}`;
            }
 
            /**
             * Checks if the current board state has a winner
             * @returns {number[] | null} The winning 3-cell indices, or null if no winner yet
             */
            function checkWin() {
                for (const combo of WINNING_COMBINATIONS) {
                    const [a, b, c] = combo;
                    if (
                        boardState[a] &&
                        boardState[a] === boardState[b] &&
                        boardState[a] === boardState[c]
                    ) {
                        return combo;
                    }
                }
                return null;
            }
 
            /**
             * Checks if all 9 cells are filled with no winner
             * @returns {boolean}
             */
            function checkDraw() {
                return boardState.every(cell => cell !== '');
            }
 
            /**
             * Disables all board cells when a round ends
             */
            function lockBoard() {
                cells.forEach(cell => {
                    cell.disabled = true;
                });
            }
 
            /**
             * Handles a player clicking a cell on the 3x3 grid
             * @param {Event} event
             */
            function handleCellClick(event) {
                try {
                    const cell = event.currentTarget;
                    const index = Number(cell.getAttribute('data-index'));
 
                    // Ignore clicks if cell is already taken or game has ended
                    if (!gameActive || boardState[index] !== '') {
                        return;
                    }
 
                    // Update board state and render mark
                    boardState[index] = currentPlayer;
                    cell.classList.add(currentPlayer === 'X' ? 'mark-x' : 'mark-o');
                    cell.innerHTML = `<span class="cell-content">${currentPlayer}</span>`;
                    cell.disabled = true;
 
                    // Evaluate win condition
                    const winningCombo = checkWin();
                    if (winningCombo) {
                        gameActive = false;
                        lockBoard();
 
                        // Highlight winning cells
                        winningCombo.forEach(winIdx => {
                            cells[winIdx].classList.add('winner');
                        });
 
                        // Update scoreboard & status
                        scores[currentPlayer]++;
                        scoreXEl.textContent = scores.X;
                        scoreOEl.textContent = scores.O;
                        updateStatus(`Player ${currentPlayer} Wins! 🎉`, 'win');
                        return;
                    }
 
                    // Evaluate draw condition
                    if (checkDraw()) {
                        gameActive = false;
                        lockBoard();
 
                        scores.draws++;
                        scoreDrawsEl.textContent = scores.draws;
                        updateStatus("It's a Draw! 🤝", 'draw');
                        return;
                    }
 
                    // Switch turns
                    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
                    updateStatus(
                        `Player ${currentPlayer}'s Turn`,
                        currentPlayer === 'X' ? 'turn-x' : 'turn-o'
                    );
                } catch (error) {
                    console.error('Error handling cell move:', error);
                }
            }
 
            /**
             * Resets the 3x3 board for a new round while keeping scores
             */
            function restartGame() {
                boardState = Array(9).fill('');
                currentPlayer = 'X';
                gameActive = true;
 
                cells.forEach(cell => {
                    cell.innerHTML = '';
                    cell.disabled = false;
                    cell.classList.remove('mark-x', 'mark-o', 'winner');
                });
 
                updateStatus("Player X's Turn", 'turn-x');
            }
 
            /**
             * Resets both the scoreboard and the board
             */
            function resetAllScores() {
                scores = { X: 0, O: 0, draws: 0 };
                scoreXEl.textContent = '0';
                scoreOEl.textContent = '0';
                scoreDrawsEl.textContent = '0';
                restartGame();
            }
 
            // Event Listeners
            cells.forEach(cell => cell.addEventListener('click', handleCellClick));
            restartBtn.addEventListener('click', restartGame);
            resetScoresBtn.addEventListener('click', resetAllScores);
        });

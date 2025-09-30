document.addEventListener('DOMContentLoaded', () => {
    const gridEl = document.getElementById('sudoku-grid');
    const solveBtn = document.getElementById('solve-button');
    const resetBtn = document.getElementById('reset-button');
    const messageEl = document.getElementById('message');

    // A sample unsolved Sudoku puzzle
    const initialGrid = [
        [5, 3, 0, 0, 7, 0, 0, 0, 0],
        [6, 0, 0, 1, 9, 5, 0, 0, 0],
        [0, 9, 8, 0, 0, 0, 0, 6, 0],
        [8, 0, 0, 0, 6, 0, 0, 0, 3],
        [4, 0, 0, 8, 0, 3, 0, 0, 1],
        [7, 0, 0, 0, 2, 0, 0, 0, 6],
        [0, 6, 0, 0, 0, 0, 2, 8, 0],
        [0, 0, 0, 4, 1, 9, 0, 0, 5],
        [0, 0, 0, 0, 8, 0, 0, 7, 9]
    ];
    
    // A mutable copy of the grid for the solver to work on
    let grid = initialGrid.map(row => [...row]);

    // Function to render the grid on the HTML page
    function renderGrid(currentGrid) {
        gridEl.innerHTML = '';
        for (let r = 0; r < 9; r++) {
            for (let c = 0; c < 9; c++) {
                const cell = document.createElement('div');
                cell.classList.add('grid-cell');
                
                // Set text content based on whether it's an initial value or solved value
                const value = currentGrid[r][c] !== 0 ? currentGrid[r][c] : '';
                cell.textContent = value;
                
                // Add class for styling initial values differently
                if (initialGrid[r][c] !== 0) {
                    cell.classList.add('initial-value');
                } else if (currentGrid[r][c] !== 0) {
                    cell.classList.add('solved-value');
                }
                gridEl.appendChild(cell);
            }
        }
    }
    
    // Backtracking algorithm implementation
    function solveSudoku() {
        messageEl.textContent = 'Solving...';
        
        function solve() {
            let emptyCell = findEmptyCell();
            if (!emptyCell) {
                return true;
            }
            let [row, col] = emptyCell;

            for (let num = 1; num <= 9; num++) {
                if (isValid(row, col, num)) {
                    grid[row][col] = num;
                    if (solve()) {
                        return true;
                    }
                    grid[row][col] = 0; // Backtrack
                }
            }
            return false;
        }

        if (solve()) {
            messageEl.textContent = 'Puzzle solved!';
            renderGrid(grid);
        } else {
            messageEl.textContent = 'No solution found.';
        }
    }

    // Helper functions for the algorithm (findEmptyCell, isValid) remain the same.
    function findEmptyCell() {
        for (let r = 0; r < 9; r++) {
            for (let c = 0; c < 9; c++) {
                if (grid[r][c] === 0) {
                    return [r, c];
                }
            }
        }
        return null;
    }

    function isValid(row, col, num) {
        // Check row
        for (let i = 0; i < 9; i++) {
            if (grid[row][i] === num) return false;
        }
        // Check column
        for (let i = 0; i < 9; i++) {
            if (grid[i][col] === num) return false;
        }
        // Check 3x3 box
        const startRow = Math.floor(row / 3) * 3;
        const startCol = Math.floor(col / 3) * 3;
        for (let r = 0; r < 3; r++) {
            for (let c = 0; c < 3; c++) {
                if (grid[startRow + r][startCol + c] === num) return false;
            }
        }
        return true;
    }
    
    // Event listeners
    solveBtn.addEventListener('click', () => {
        grid = initialGrid.map(row => [...row]); // Reset grid before solving
        solveSudoku();
    });
    
    // Corrected reset function
    resetBtn.addEventListener('click', () => {
        grid = initialGrid.map(row => [...row]); // Reset the mutable grid
        renderGrid(initialGrid); // Render the immutable, original grid
        messageEl.textContent = '';
    });

    // Initial render of the grid
    renderGrid(initialGrid);
});
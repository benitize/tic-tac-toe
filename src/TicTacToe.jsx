import React, { useState } from 'react'

function TicTacToe(){
    
    const[board, setBoard] = useState(Array(9).fill(""));
    const[isXNext, setIsXNext] = useState(true);

    function handleClick(index){
        if(board[index] !== "" || checkWinner(board)) return;

        const updateBoard = [...board];
        updateBoard[index] = isXNext ? "X" : "O";
        setBoard(updateBoard);
        setIsXNext(!isXNext);

    }

    function resetGame(){
        setBoard(Array(9).fill(""));
        setIsXNext(true);
    }

    function checkWinner(b){
        const winPatterns = [
            [0,1,2],
            [3,4,5],
            [6,7,8],
            [0,3,6],
            [1,4,7],
            [2,5,8],
            [0,4,8],
            [2,4,6]
        ];

        for(const[a,b1,c] of winPatterns){
            if(b[a] && b[a] === b[b1] && b[a]===b[c]){
                return b[a];
            }
        }
        return null;
    }
    const winner = checkWinner(board);
    const status = winner ? `Winner is ${winner}` : `Next player: ${isXNext? "X" : "O"}`;

    return(
        <div className="game-container">
            <h1>Tic-Tac-Toe</h1>
            <h2>{status}</h2>

            <div className="board">
                {board.map((value, index) => (
                    <button key = {index} className="cell" onClick={() => handleClick(index)}>{value}</button>
                ))}
            </div>
            <button className = "reset-btn" onClick={resetGame}>Reset</button>
        </div>
    );
}

export default TicTacToe
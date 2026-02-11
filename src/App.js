import React, { useState } from "react";
import { createRoot } from "react-dom/client";

/* ---------- Styles (unchanged) ---------- */

const rowStyle = { display: "flex" };

const squareStyle = {
    width: "60px",
    height: "60px",
    backgroundColor: "#ddd",
    margin: "4px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "20px",
    color: "white",
    cursor: "pointer"
};

const boardStyle = {
    backgroundColor: "#eee",
    width: "208px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    border: "3px #eee solid"
};

const containerStyle = {
    display: "flex",
    alignItems: "center",
    flexDirection: "column"
};

const instructionsStyle = {
    marginTop: "5px",
    marginBottom: "5px",
    fontWeight: "bold",
    fontSize: "16px"
};

const buttonStyle = {
    marginTop: "15px",
    marginBottom: "16px",
    width: "80px",
    height: "40px",
    backgroundColor: "#8acaca",
    color: "white",
    fontSize: "16px"
};

/* ---------- Helper: Check Winner ---------- */

function calculateWinner(squares) {
    const lines = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8], // rows
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8], // columns
        [0, 4, 8],
        [2, 4, 6] // diagonals
    ];

    for (let line of lines) {
        const [a, b, c] = line;
        if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
            return squares[a];
        }
    }
    return null;
}

/* ---------- Square ---------- */

function Square({ value, onClick }) {
    return ( <
        div className = "square"
        style = { squareStyle }
        onClick = { onClick } > { value } <
        /div>
    );
}

/* ---------- Board ---------- */

function Board() {
    const [squares, setSquares] = useState(Array(9).fill(null));
    const [xIsNext, setXIsNext] = useState(true);

    const winner = calculateWinner(squares);

    function handleClick(index) {
        if (squares[index] || winner) return;

        const newSquares = squares.slice();
        newSquares[index] = xIsNext ? "X" : "O";

        setSquares(newSquares);
        setXIsNext(!xIsNext);
    }

    function resetGame() {
        setSquares(Array(9).fill(null));
        setXIsNext(true);
    }

    return ( <
        div style = { containerStyle }
        className = "gameBoard" >

        <
        div id = "statusArea"
        className = "status"
        style = { instructionsStyle } > { winner ? `Winner: ${winner}` : `Next player: ${xIsNext ? "X" : "O"}` } <
        /div>

        <
        div id = "winnerArea"
        className = "winner"
        style = { instructionsStyle } >
        Winner: < span > { winner ? winner : "None" } < /span> < /
        div >

        <
        button style = { buttonStyle }
        onClick = { resetGame } > Reset < /button>

        <
        div style = { boardStyle } >
        <
        div className = "board-row"
        style = { rowStyle } >
        <
        Square value = { squares[0] }
        onClick = {
            () => handleClick(0)
        }
        /> <
        Square value = { squares[1] }
        onClick = {
            () => handleClick(1)
        }
        /> <
        Square value = { squares[2] }
        onClick = {
            () => handleClick(2)
        }
        /> < /
        div >

        <
        div className = "board-row"
        style = { rowStyle } >
        <
        Square value = { squares[3] }
        onClick = {
            () => handleClick(3)
        }
        /> <
        Square value = { squares[4] }
        onClick = {
            () => handleClick(4)
        }
        /> <
        Square value = { squares[5] }
        onClick = {
            () => handleClick(5)
        }
        /> < /
        div >

        <
        div className = "board-row"
        style = { rowStyle } >
        <
        Square value = { squares[6] }
        onClick = {
            () => handleClick(6)
        }
        /> <
        Square value = { squares[7] }
        onClick = {
            () => handleClick(7)
        }
        /> <
        Square value = { squares[8] }
        onClick = {
            () => handleClick(8)
        }
        /> < /
        div > <
        /div> < /
        div >
    );
}

/* ---------- Game ---------- */

function Game() {
    return ( <
        div className = "game" >
        <
        div className = "game-board" >
        <
        Board / >
        <
        /div> < /
        div >
    );
}

/* ---------- Render ---------- */
export default Game;
import { useState } from 'react'

const LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]]

export default function TicTacToe() {
  const [board, setBoard] = useState(Array(9).fill(null))
  const turn = board.filter(Boolean).length % 2 ? 'O' : 'X'
  const line = LINES.find(([a, b, c]) => board[a] && board[a] === board[b] && board[a] === board[c])
  const draw = !line && board.every(Boolean)
  const status = line ? `${board[line[0]]} wins` : draw ? 'It’s a draw' : `${turn} to play`

  return (
    <div className="ttt">
      <div className="board">
        {board.map((mark, i) => (
          <button
            key={i}
            type="button"
            className={line?.includes(i) ? 'win' : ''}
            aria-label={`Row ${Math.floor(i / 3) + 1}, column ${(i % 3) + 1}: ${mark ?? 'empty'}`}
            disabled={Boolean(mark || line)}
            onClick={() => setBoard(board.map((m, j) => (j === i ? turn : m)))}
          >
            {mark}
          </button>
        ))}
      </div>
      <p aria-live="polite">{status}</p>
      <button type="button" className="btn" onClick={() => setBoard(Array(9).fill(null))}>New game</button>
    </div>
  )
}

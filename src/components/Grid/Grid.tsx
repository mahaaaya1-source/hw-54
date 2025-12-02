import React from 'react'
import Cell from '../Cell/Cell'
import './Grid.css'
import { CellState } from '../../types'

interface Props {
  cells: CellState[]
  onCellClick: (index: number) => void
}

const GRID_SIZE = 6

const Grid: React.FC<Props> = ({ cells, onCellClick }) => {
  return (
    <div className="Grid" style={{ width: GRID_SIZE * 44 }}>
      {cells.map((cell, idx) => (
        <Cell
          key={idx}
          index={idx}
          hasItem={cell.hasItem}
          clicked={cell.clicked}
          onClick={() => onCellClick(idx)}
        />
      ))}
    </div>
  )
}

export default Grid

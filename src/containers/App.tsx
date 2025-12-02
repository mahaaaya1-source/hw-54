import React, { useCallback, useState } from 'react'
import Grid from '../components/Grid/Grid'
import Counter from '../components/Counter/Counter'
import ResetButton from '../components/ResetButton/ResetButton'
import { CellState } from '../types'

const GRID_SIZE = 6 

const createCells = (): CellState[] => {
  const cells = Array.from({ length: GRID_SIZE * GRID_SIZE }).map(() => ({
    hasItem: false,
    clicked: false
  }))
  const itemIndex = Math.floor(Math.random() * cells.length)
  cells[itemIndex].hasItem = true
  return cells
}

const App: React.FC = () => {
  const [cells, setCells] = useState<CellState[]>(() => createCells())
  const [tries, setTries] = useState<number>(0)
  const [found, setFound] = useState<boolean>(false)

  const onCellClick = useCallback((index: number) => {
    if (found) return
    setCells(prev => {
      if (prev[index].clicked) return prev
      const next = prev.slice()
      next[index] = { ...next[index], clicked: true }
      if (next[index].hasItem) {
        setFound(true)
      }
      return next
    })
    setTries(t => t + 1)
  }, [found])

  const onReset = useCallback(() => {
    setCells(createCells())
    setTries(0)
    setFound(false)
  }, [])

  return (
    <div className="App">
      <h1>Find the hidden item</h1>
      <Counter tries={tries} found={found} />
      <Grid cells={cells} onCellClick={onCellClick} />
      <div style={{ marginTop: '12px' }}>
        <ResetButton onReset={onReset} />
      </div>
      {found && <p className="found-message">Congratulations — item found in {tries} tries!</p>}
    </div>
  )
}

export default App

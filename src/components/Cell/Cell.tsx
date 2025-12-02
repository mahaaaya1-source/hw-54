import React from 'react'
import './Cell.css'

interface Props {
  index: number
  hasItem: boolean
  clicked: boolean
  onClick: () => void
}

const Cell: React.FC<Props> = ({ hasItem, clicked, onClick }) => {
  const classNames = ['Cell']
  if (clicked) classNames.push('Cell-open')

  return (
    <div className={classNames.join(' ')} onClick={onClick} role="button" aria-pressed={clicked}>
      {clicked && hasItem && <span className="Cell-item">O</span>}
    </div>
  )
}

export default Cell

import React from 'react'
import './ResetButton.css'

interface Props {
  onReset: () => void
}

const ResetButton: React.FC<Props> = ({ onReset }) => {
  return (
    <button className="ResetButton" onClick={onReset}>
      Reset
    </button>
  )
}

export default ResetButton

import React from 'react'

interface Props {
  tries: number
  found: boolean
}

const Counter: React.FC<Props> = ({ tries, found }) => {
  const style: React.CSSProperties = { color: 'green' }

  if (!found && tries > 0 && tries <= 5) {
    style.color = 'orange'
  } else if (!found && tries > 5) {
    style.color = 'red'
    style.fontWeight = 'bold'
  }

  return <p style={style}>Tries: {tries}</p>
}

export default Counter

import React from 'react'

export default function Cta({ text = 'Get Started', variant = 'primary', onClick, className = '' }) {
  const btnClass = `btn btn-${variant} ${className}`
  return (
    <button className={btnClass} type="button" onClick={onClick}>
      {text}
    </button>
  )
}

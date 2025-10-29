import React from 'react'

export default function Spinner({ size = 'sm', className = '', label = 'Loading' }){
  const sizeClass = size === 'sm' ? 'spinner-sm' : size === 'md' ? 'spinner-md' : 'spinner-lg'
  return (
    <span className={`spinner-base ${sizeClass} ${className}`} role="status" aria-label={label} aria-hidden="false"></span>
  )
}

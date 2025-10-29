import React from 'react'

export default function Alert({ type = 'info', children }) {
  const base = 'p-3 rounded-md'
  const cls = type === 'error' ? `${base} bg-red-50 text-red-700` : `${base} bg-green-50 text-green-700`
  return <div className={cls}>{children}</div>
}


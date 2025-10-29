import React from 'react'
import Spinner from './Spinner'

export default function Button({ children, onClick, type='button', disabled=false, className='', loading=false, loadingText='' }){
  return (
    <button type={type} onClick={onClick} disabled={disabled || loading} className={`px-4 py-2 bg-slate-800 text-white rounded-md flex items-center gap-2 ${className}`}>
      {loading ? <Spinner size="sm" label={loadingText || 'Loading'} /> : null}
      <span>{loading && loadingText ? loadingText : children}</span>
    </button>
  )
}

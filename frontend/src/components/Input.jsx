import React from 'react'

function Input({ value, onChange, type='text', placeholder='', disabled=false, ariaLabel, className='', error, id }){
  return (
    <div>
      <input
        id={id}
        aria-label={ariaLabel}
        value={value}
        onChange={onChange}
        type={type}
        placeholder={placeholder}
        disabled={disabled}
        className={`w-full px-3 py-2 border rounded-md bg-white dark:bg-slate-800 ${className}`}
      />
      {error && <div className="field-error">{error}</div>}
    </div>
  )
}

export default Input

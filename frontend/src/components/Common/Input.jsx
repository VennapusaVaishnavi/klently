import React from 'react';

const Input = ({
  label,
  type = 'text',
  error,
  placeholder,
  value,
  onChange,
  name,
  required = false,
  className = '',
  ...props
}) => {
  return (
    <div className={`flex flex-col w-full mb-4 ${className}`}>
      {label && (
        <label className="text-sm font-semibold mb-1.5 text-slate-700 dark:text-slate-300 transition-colors">
          {label}
          {required && <span className="text-rose-500 ml-0.5">*</span>}
        </label>
      )}
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        className={`w-full px-4 py-2.5 rounded-xl border bg-white/50 dark:bg-slate-900/50 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 outline-none transition-all duration-200
          ${error 
            ? 'border-rose-500 ring-2 ring-rose-500/10 focus:border-rose-500 focus:ring-rose-500/20' 
            : 'border-slate-200 dark:border-slate-800 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20'
          }
        `}
        {...props}
      />
      {error && (
        <p className="text-xs text-rose-500 mt-1 font-medium animate-[slideIn_0.15s_ease-out]">
          {error}
        </p>
      )}
    </div>
  );
};

export default Input;

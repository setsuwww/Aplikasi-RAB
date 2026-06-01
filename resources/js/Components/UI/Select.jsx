import React from 'react';

const Select = ({ label, error, className = '', children, ...props }) => {
    return (
        <div className="w-full">
            {label && (
                <label className="block text-sm font-medium text-stone-700 mb-1.5">
                    {label}
                </label>
            )}
            <select
                {...props}
                className={`w-full px-3 py-2 text-sm border border-stone-200 focus:border-stone-400 focus:ring-0 transition-all duration-200 bg-white appearance-none ${error ? 'border-red-500' : ''} ${className}`}
                style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2378716c'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 0.75rem center', backgroundSize: '1rem' }}
            >
                {children}
            </select>
            {error && (
                <p className="mt-1.5 text-xs text-red-600">{error}</p>
            )}
        </div>
    );
};

export default Select;

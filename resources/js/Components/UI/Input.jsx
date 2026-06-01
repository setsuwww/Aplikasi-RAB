import React from 'react';

const Input = ({ label, error, className = '', ...props }) => {
    return (
        <div className="w-full">
            {label && (
                <label className="block text-sm font-medium text-stone-700 mb-1.5">
                    {label}
                </label>
            )}
            <input
                {...props}
                className={`w-full px-3 py-2 text-sm border border-stone-200 focus:border-stone-400 focus:ring-0 transition-all duration-200 bg-white placeholder:text-stone-400 ${error ? 'border-red-500' : ''} ${className}`}
            />
            {error && (
                <p className="mt-1.5 text-xs text-red-600">{error}</p>
            )}
        </div>
    );
};

export default Input;

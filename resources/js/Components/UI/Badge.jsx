import React from 'react';

const Badge = ({ variant = 'default', children, className = '' }) => {
    const variants = {
        default: 'bg-stone-100 text-stone-700 border-stone-200',
        success: 'bg-emerald-50 text-emerald-700 border-emerald-100',
        warning: 'bg-amber-50 text-amber-700 border-amber-100',
        danger: 'bg-red-50 text-red-700 border-red-100',
        info: 'bg-sky-50 text-sky-700 border-sky-100',
    };

    return (
        <span className={`px-2.5 py-0.5 text-xs font-semibold border rounded-full ${variants[variant]} ${className}`}>
            {children}
        </span>
    );
};

export default Badge;

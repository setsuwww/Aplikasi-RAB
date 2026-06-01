import React from 'react';

const PageHeader = ({ title, description, actions }) => {
    return (
        <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
                <h1 className="text-2xl font-bold text-stone-900 tracking-tight">{title}</h1>
                {description && (
                    <p className="mt-1 text-sm text-stone-500">{description}</p>
                )}
            </div>
            {actions && (
                <div className="flex items-center gap-3">
                    {actions}
                </div>
            )}
        </div>
    );
};

export default PageHeader;

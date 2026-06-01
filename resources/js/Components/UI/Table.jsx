import React from 'react';

const Table = ({ headings, children, className = '' }) => {
    return (
        <div className={`overflow-x-auto ${className}`}>
            <table className="min-w-full divide-y divide-stone-200">
                <thead className="bg-stone-50">
                    <tr>
                        {headings.map((heading, i) => (
                            <th
                                key={i}
                                className="px-6 py-3 text-left text-[10px] font-bold text-stone-500 uppercase tracking-wider"
                            >
                                {heading}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="bg-white divide-y divide-stone-100">
                    {children}
                </tbody>
            </table>
        </div>
    );
};

Table.Row = ({ children, className = '' }) => (
    <tr className={`hover:bg-stone-50 transition-colors duration-150 ${className}`}>
        {children}
    </tr>
);

Table.Cell = ({ children, className = '' }) => (
    <td className={`px-6 py-4 whitespace-nowrap text-sm text-stone-600 ${className}`}>
        {children}
    </td>
);

export default Table;

import React from 'react';
import Card from './Card';

const StatCard = ({ label, value, description, trend, trendValue, icon: Icon }) => {
    return (
        <Card>
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-xs font-bold text-stone-500 uppercase tracking-wider">{label}</p>
                    <h3 className="mt-2 text-2xl font-bold text-stone-900 tracking-tight">{value}</h3>
                    {description && (
                        <p className="mt-1 text-xs text-stone-400 font-medium">{description}</p>
                    )}
                    {trend && (
                        <div className="mt-4 flex items-center gap-1.5">
                            <span className={`text-xs font-bold px-1.5 py-0.5 rounded ${trend === 'up' ? 'text-emerald-700 bg-emerald-50' : 'text-red-700 bg-red-50'}`}>
                                {trend === 'up' ? '↑' : '↓'} {trendValue}
                            </span>
                            <span className="text-[10px] font-bold text-stone-400 uppercase tracking-tight">vs last period</span>
                        </div>
                    )}
                </div>
                {Icon && (
                    <div className="p-2.5 bg-stone-50 border border-stone-100 rounded-lg">
                        <Icon className="w-5 h-5 text-stone-500" />
                    </div>
                )}
            </div>
        </Card>
    );
};

export default StatCard;

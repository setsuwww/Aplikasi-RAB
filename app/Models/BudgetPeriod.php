<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class BudgetPeriod extends Model
{
    use HasFactory;

    protected $fillable = [
        "name",
        "month",
        "year",
        "start_date",
        "end_date",
        "status",
    ];

    protected $casts = [
        "start_date" => "date",
        "end_date" => "date",
    ];

    /**
     * Scope to find the active budget period.
     */
    public function scopeActive($query)
    {
        return $query->where("status", "active");
    }

    public function budgetPlans()
    {
        return $this->hasMany(BudgetPlan::class);
    }
}

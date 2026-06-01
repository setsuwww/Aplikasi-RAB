<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class BudgetCategory extends Model
{
    use HasFactory;

    protected $fillable = ["name", "description", "status"];

    protected $casts = [
        "status" => "boolean",
    ];

    public function budgetPlans()
    {
        return $this->hasMany(BudgetPlan::class);
    }
}

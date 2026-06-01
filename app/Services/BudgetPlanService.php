<?php

namespace App\Services;

use App\Models\BudgetPlan;
use App\Models\BudgetPeriod;
use App\Models\BudgetCategory;

class BudgetPlanService
{
    public function getAll($periodId = null)
    {
        return BudgetPlan::with(['budgetPeriod', 'budgetCategory'])
            ->when($periodId, function ($query, $periodId) {
                $query->where('budget_period_id', $periodId);
            })
            ->orderBy('budget_period_id', 'desc')
            ->paginate(10);
    }

    public function create(array $data)
    {
        return BudgetPlan::create($data);
    }

    public function update(BudgetPlan $budgetPlan, array $data)
    {
        $budgetPlan->update($data);
        return $budgetPlan;
    }

    public function delete(BudgetPlan $budgetPlan)
    {
        return $budgetPlan->delete();
    }

    public function getActivePeriod()
    {
        return BudgetPeriod::where('status', 'active')->first();
    }

    public function getPeriods()
    {
        return BudgetPeriod::orderBy('year', 'desc')->orderBy('month', 'desc')->get();
    }

    public function getCategories()
    {
        return BudgetCategory::where('status', true)->orderBy('name')->get();
    }
}

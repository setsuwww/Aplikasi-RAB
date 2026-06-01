<?php

namespace App\Services;

use App\Models\BudgetPeriod;
use App\Models\BudgetPlan;
use App\Models\Expense;
use Illuminate\Support\Facades\DB;

class DashboardService
{
    public function getStatistics($periodId = null)
    {
        if (!$periodId) {
            $period = BudgetPeriod::where('status', 'active')->first() ?? BudgetPeriod::orderBy('year', 'desc')->orderBy('month', 'desc')->first();
            $periodId = $period?->id;
        } else {
            $period = BudgetPeriod::find($periodId);
        }

        if (!$period) {
            return [
                'totalBudget' => 0,
                'totalActual' => 0,
                'remainingBudget' => 0,
                'percentageUsed' => 0,
                'recentTransactions' => [],
                'chartData' => [],
                'activePeriod' => null,
            ];
        }

        $totalBudget = BudgetPlan::where('budget_period_id', $periodId)->sum('planned_amount');
        $totalActual = Expense::where('budget_period_id', $periodId)->sum('amount');

        $recentTransactions = Expense::with('budgetCategory')
            ->where('budget_period_id', $periodId)
            ->orderBy('expense_date', 'desc')
            ->limit(5)
            ->get();

        $chartData = $this->getChartData($periodId);

        return [
            'totalBudget' => (float) $totalBudget,
            'totalActual' => (float) $totalActual,
            'remainingBudget' => $totalBudget - $totalActual,
            'percentageUsed' => $totalBudget > 0 ? round(($totalActual / $totalBudget) * 100, 2) : 0,
            'recentTransactions' => $recentTransactions,
            'chartData' => $chartData,
            'activePeriod' => $period,
        ];
    }

    public function getMonitoringData($periodId)
    {
        $categories = DB::table('budget_categories')
            ->where('status', true)
            ->get();

        $data = [];
        foreach ($categories as $category) {
            $budget = BudgetPlan::where('budget_period_id', $periodId)
                ->where('budget_category_id', $category->id)
                ->sum('planned_amount');

            $actual = Expense::where('budget_period_id', $periodId)
                ->where('budget_category_id', $category->id)
                ->sum('amount');

            $data[] = [
                'category_name' => $category->name,
                'budget_amount' => (float) $budget,
                'actual_amount' => (float) $actual,
                'remaining_amount' => $budget - $actual,
                'percentage_used' => $budget > 0 ? round(($actual / $budget) * 100, 2) : 0,
            ];
        }

        return $data;
    }

    private function getChartData($periodId)
    {
        // Simple chart data: Budget vs Actual per Category
        $plans = BudgetPlan::with('budgetCategory')
            ->where('budget_period_id', $periodId)
            ->get();

        $labels = [];
        $budgetValues = [];
        $actualValues = [];

        foreach ($plans as $plan) {
            $labels[] = $plan->budgetCategory->name;
            $budgetValues[] = (float) $plan->planned_amount;
            $actualValues[] = (float) Expense::where('budget_period_id', $periodId)
                ->where('budget_category_id', $plan->budget_category_id)
                ->sum('amount');
        }

        return [
            'labels' => $labels,
            'budget' => $budgetValues,
            'actual' => $actualValues,
        ];
    }
}

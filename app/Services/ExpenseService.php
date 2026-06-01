<?php

namespace App\Services;

use App\Models\Expense;
use App\Models\BudgetPeriod;
use App\Models\BudgetCategory;
use Illuminate\Support\Facades\Storage;

class ExpenseService
{
    public function getAll($periodId = null)
    {
        return Expense::with(['budgetPeriod', 'budgetCategory'])
            ->when($periodId, function ($query, $periodId) {
                $query->where('budget_period_id', $periodId);
            })
            ->orderBy('expense_date', 'desc')
            ->paginate(10);
    }

    public function create(array $data)
    {
        if (isset($data['receipt'])) {
            $data['receipt_path'] = $data['receipt']->store('receipts', 'public');
        }

        return Expense::create($data);
    }

    public function update(Expense $expense, array $data)
    {
        if (isset($data['receipt'])) {
            // Delete old receipt if exists
            if ($expense->receipt_path) {
                Storage::disk('public')->delete($expense->receipt_path);
            }
            $data['receipt_path'] = $data['receipt']->store('receipts', 'public');
        }

        $expense->update($data);
        return $expense;
    }

    public function delete(Expense $expense)
    {
        if ($expense->receipt_path) {
            Storage::disk('public')->delete($expense->receipt_path);
        }
        return $expense->delete();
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

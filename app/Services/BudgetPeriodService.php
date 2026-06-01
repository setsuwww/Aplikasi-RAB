<?php

namespace App\Services;

use App\Models\BudgetPeriod;
use Illuminate\Support\Facades\DB;
use Exception;

class BudgetPeriodService
{
    public function getAll($search = null)
    {
        return BudgetPeriod::query()
            ->when($search, function ($query, $search) {
                $query->where('name', 'like', "%{$search}%");
            })
            ->orderBy('year', 'desc')
            ->orderBy('month', 'desc')
            ->paginate(10);
    }

    public function create(array $data)
    {
        return DB::transaction(function () use ($data) {
            if ($data['status'] === 'active') {
                $this->deactivateAll();
            }

            return BudgetPeriod::create($data);
        });
    }

    public function update(BudgetPeriod $budgetPeriod, array $data)
    {
        return DB::transaction(function () use ($budgetPeriod, $data) {
            if ($data['status'] === 'active') {
                $this->deactivateAll();
            }

            $budgetPeriod->update($data);
            return $budgetPeriod;
        });
    }

    public function delete(BudgetPeriod $budgetPeriod)
    {
        return $budgetPeriod->delete();
    }

    private function deactivateAll()
    {
        BudgetPeriod::where('status', 'active')->update(['status' => 'closed']);
    }
}

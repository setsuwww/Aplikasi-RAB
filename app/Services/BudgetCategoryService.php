<?php

namespace App\Services;

use App\Models\BudgetCategory;

class BudgetCategoryService
{
    public function getAll($search = null)
    {
        return BudgetCategory::query()
            ->when($search, function ($query, $search) {
                $query->where('name', 'like', "%{$search}%");
            })
            ->orderBy('name')
            ->paginate(10);
    }

    public function create(array $data)
    {
        return BudgetCategory::create($data);
    }

    public function update(BudgetCategory $budgetCategory, array $data)
    {
        $budgetCategory->update($data);
        return $budgetCategory;
    }

    public function delete(BudgetCategory $budgetCategory)
    {
        return $budgetCategory->delete();
    }
}

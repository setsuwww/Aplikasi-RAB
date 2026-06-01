<?php

namespace App\Http\Controllers;

use App\Http\Requests\BudgetCategoryRequest;
use App\Models\BudgetCategory;
use App\Services\BudgetCategoryService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class BudgetCategoryController extends Controller
{
    public function __construct(
        protected BudgetCategoryService $service
    ) {}

    public function index(Request $request)
    {
        return Inertia::render('BudgetCategories/Index', [
            'categories' => $this->service->getAll($request->search),
            'filters' => $request->only(['search']),
        ]);
    }

    public function create()
    {
        return Inertia::render('BudgetCategories/Create');
    }

    public function store(BudgetCategoryRequest $request)
    {
        $this->service->create($request->validated());
        return redirect()->route('budget-categories.index')->with('success', 'Budget category created successfully.');
    }

    public function edit(BudgetCategory $budgetCategory)
    {
        return Inertia::render('BudgetCategories/Edit', [
            'category' => $budgetCategory,
        ]);
    }

    public function update(BudgetCategoryRequest $request, BudgetCategory $budgetCategory)
    {
        $this->service->update($budgetCategory, $request->validated());
        return redirect()->route('budget-categories.index')->with('success', 'Budget category updated successfully.');
    }

    public function destroy(BudgetCategory $budgetCategory)
    {
        $this->service->delete($budgetCategory);
        return redirect()->route('budget-categories.index')->with('success', 'Budget category deleted successfully.');
    }
}

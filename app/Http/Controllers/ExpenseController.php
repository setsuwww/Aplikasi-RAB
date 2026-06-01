<?php

namespace App\Http\Controllers;

use App\Http\Requests\ExpenseRequest;
use App\Models\Expense;
use App\Services\ExpenseService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ExpenseController extends Controller
{
    public function __construct(
        protected ExpenseService $service
    ) {}

    public function index(Request $request)
    {
        return Inertia::render('Expenses/Index', [
            'expenses' => $this->service->getAll($request->period_id),
            'periods' => $this->service->getPeriods(),
            'filters' => $request->only(['period_id']),
        ]);
    }

    public function create()
    {
        return Inertia::render('Expenses/Create', [
            'periods' => $this->service->getPeriods(),
            'categories' => $this->service->getCategories(),
            'activePeriod' => $this->service->getActivePeriod(),
        ]);
    }

    public function store(ExpenseRequest $request)
    {
        $this->service->create($request->validated());
        return redirect()->route('expenses.index')->with('success', 'Expense recorded successfully.');
    }

    public function edit(Expense $expense)
    {
        return Inertia::render('Expenses/Edit', [
            'expense' => $expense,
            'periods' => $this->service->getPeriods(),
            'categories' => $this->service->getCategories(),
        ]);
    }

    public function update(ExpenseRequest $request, Expense $expense)
    {
        $this->service->update($expense, $request->validated());
        return redirect()->route('expenses.index')->with('success', 'Expense updated successfully.');
    }

    public function destroy(Expense $expense)
    {
        $this->service->delete($expense);
        return redirect()->route('expenses.index')->with('success', 'Expense deleted successfully.');
    }
}

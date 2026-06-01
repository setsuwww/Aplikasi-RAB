<?php

namespace App\Http\Controllers;

use App\Http\Requests\BudgetPeriodRequest;
use App\Models\BudgetPeriod;
use App\Services\BudgetPeriodService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class BudgetPeriodController extends Controller
{
    public function __construct(
        protected BudgetPeriodService $service
    ) {}

    public function index(Request $request)
    {
        return Inertia::render('BudgetPeriods/Index', [
            'periods' => $this->service->getAll($request->search),
            'filters' => $request->only(['search']),
        ]);
    }

    public function create()
    {
        return Inertia::render('BudgetPeriods/Create');
    }

    public function store(BudgetPeriodRequest $request)
    {
        $this->service->create($request->validated());
        return redirect()->route('budget-periods.index')->with('success', 'Budget period created successfully.');
    }

    public function edit(BudgetPeriod $budgetPeriod)
    {
        return Inertia::render('BudgetPeriods/Edit', [
            'period' => $budgetPeriod,
        ]);
    }

    public function update(BudgetPeriodRequest $request, BudgetPeriod $budgetPeriod)
    {
        $this->service->update($budgetPeriod, $request->validated());
        return redirect()->route('budget-periods.index')->with('success', 'Budget period updated successfully.');
    }

    public function destroy(BudgetPeriod $budgetPeriod)
    {
        $this->service->delete($budgetPeriod);
        return redirect()->route('budget-periods.index')->with('success', 'Budget period deleted successfully.');
    }
}

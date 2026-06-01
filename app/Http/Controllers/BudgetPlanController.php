<?php

namespace App\Http\Controllers;

use App\Http\Requests\BudgetPlanRequest;
use App\Models\BudgetPlan;
use App\Services\BudgetPlanService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class BudgetPlanController extends Controller
{
    public function __construct(
        protected BudgetPlanService $service
    ) {}

    public function index(Request $request)
    {
        return Inertia::render('BudgetPlans/Index', [
            'plans' => $this->service->getAll($request->period_id),
            'periods' => $this->service->getPeriods(),
            'filters' => $request->only(['period_id']),
        ]);
    }

    public function create()
    {
        return Inertia::render('BudgetPlans/Create', [
            'periods' => $this->service->getPeriods(),
            'categories' => $this->service->getCategories(),
            'activePeriod' => $this->service->getActivePeriod(),
        ]);
    }

    public function store(BudgetPlanRequest $request)
    {
        $this->service->create($request->validated());
        return redirect()->route('budget-plans.index')->with('success', 'Budget plan created successfully.');
    }

    public function edit(BudgetPlan $budgetPlan)
    {
        return Inertia::render('BudgetPlans/Edit', [
            'plan' => $budgetPlan,
            'periods' => $this->service->getPeriods(),
            'categories' => $this->service->getCategories(),
        ]);
    }

    public function update(BudgetPlanRequest $request, BudgetPlan $budgetPlan)
    {
        $this->service->update($budgetPlan, $request->validated());
        return redirect()->route('budget-plans.index')->with('success', 'Budget plan updated successfully.');
    }

    public function destroy(BudgetPlan $budgetPlan)
    {
        $this->service->delete($budgetPlan);
        return redirect()->route('budget-plans.index')->with('success', 'Budget plan deleted successfully.');
    }
}

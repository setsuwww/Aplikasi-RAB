<?php

namespace App\Http\Controllers;

use App\Services\DashboardService;
use App\Models\BudgetPeriod;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function __construct(
        protected DashboardService $service
    ) {}

    public function index(Request $request)
    {
        return Inertia::render('Dashboard', [
            'stats' => $this->service->getStatistics($request->period_id),
            'periods' => BudgetPeriod::orderBy('year', 'desc')->orderBy('month', 'desc')->get(),
            'filters' => $request->only(['period_id']),
        ]);
    }

    public function monitoring(Request $request)
    {
        $period = $request->period_id
            ? BudgetPeriod::find($request->period_id)
            : BudgetPeriod::where('status', 'active')->first() ?? BudgetPeriod::orderBy('year', 'desc')->orderBy('month', 'desc')->first();

        return Inertia::render('Monitoring/Index', [
            'monitoringData' => $period ? $this->service->getMonitoringData($period->id) : [],
            'periods' => BudgetPeriod::orderBy('year', 'desc')->orderBy('month', 'desc')->get(),
            'activePeriod' => $period,
            'filters' => $request->only(['period_id']),
        ]);
    }
}

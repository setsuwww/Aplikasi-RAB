<?php

namespace App\Http\Controllers;

use App\Exports\BudgetVsActualExport;
use App\Models\BudgetPeriod;
use App\Services\DashboardService;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Maatwebsite\Excel\Facades\Excel;

class ReportController extends Controller
{
    public function __construct(
        protected DashboardService $service
    ) {}

    public function index()
    {
        return Inertia::render('Reports/Index', [
            'periods' => BudgetPeriod::orderBy('year', 'desc')->orderBy('month', 'desc')->get(),
        ]);
    }

    public function exportExcel(Request $request)
    {
        $request->validate(['period_id' => 'required|exists:budget_periods,id']);
        $period = BudgetPeriod::find($request->period_id);
        $fileName = 'RAB_Report_' . str_replace(' ', '_', $period->name) . '.xlsx';

        return Excel::download(new BudgetVsActualExport($this->service, $request->period_id), $fileName);
    }

    public function exportPdf(Request $request)
    {
        $request->validate(['period_id' => 'required|exists:budget_periods,id']);
        $period = BudgetPeriod::find($request->period_id);
        $data = $this->service->getMonitoringData($request->period_id);

        $totalBudget = array_sum(array_column($data, 'budget_amount'));
        $totalActual = array_sum(array_column($data, 'actual_amount'));

        $pdf = Pdf::loadView('reports.budget_vs_actual', [
            'period' => $period,
            'data' => $data,
            'totalBudget' => $totalBudget,
            'totalActual' => $totalActual,
        ]);

        return $pdf->download('RAB_Report_' . str_replace(' ', '_', $period->name) . '.pdf');
    }
}

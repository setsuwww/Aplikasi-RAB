<?php

namespace App\Exports;

use App\Services\DashboardService;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithMapping;
use Maatwebsite\Excel\Concerns\ShouldAutoSize;

class BudgetVsActualExport implements FromCollection, WithHeadings, WithMapping, ShouldAutoSize
{
    public function __construct(
        protected DashboardService $service,
        protected $periodId
    ) {}

    public function collection()
    {
        return collect($this->service->getMonitoringData($this->periodId));
    }

    public function headings(): array
    {
        return [
            'Category Name',
            'Budget Amount',
            'Actual Amount',
            'Remaining Amount',
            'Percentage Used (%)',
        ];
    }

    public function map($row): array
    {
        return [
            $row['category_name'],
            $row['budget_amount'],
            $row['actual_amount'],
            $row['remaining_amount'],
            $row['percentage_used'],
        ];
    }
}

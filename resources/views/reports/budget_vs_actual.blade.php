<!DOCTYPE html>
<html>
<head>
    <title>Budget vs Actual Report</title>
    <style>
        body { font-family: sans-serif; }
        table { width: 100%; border-collapse: collapse; margin-top: 20px; }
        th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
        th { background-color: #f2f2f2; }
        .header { text-align: center; margin-bottom: 30px; }
        .summary { margin-top: 20px; font-weight: bold; }
        .over-budget { color: red; }
    </style>
</head>
<body>
    <div className="header">
        <h1>Budget vs Actual Report</h1>
        <h2>Period: {{ $period->name }}</h2>
    </div>

    <table>
        <thead>
            <tr>
                <th>Category</th>
                <th>Budget</th>
                <th>Actual</th>
                <th>Remaining</th>
                <th>Used (%)</th>
            </tr>
        </thead>
        <tbody>
            @foreach($data as $item)
            <tr>
                <td>{{ $item['category_name'] }}</td>
                <td>{{ number_format($item['budget_amount'], 2) }}</td>
                <td>{{ number_format($item['actual_amount'], 2) }}</td>
                <td class="{{ $item['remaining_amount'] < 0 ? 'over-budget' : '' }}">
                    {{ number_format($item['remaining_amount'], 2) }}
                </td>
                <td>{{ $item['percentage_used'] }}%</td>
            </tr>
            @endforeach
        </tbody>
        <tfoot>
            <tr style="background-color: #f9f9f9; font-weight: bold;">
                <td>TOTAL</td>
                <td>{{ number_format($totalBudget, 2) }}</td>
                <td>{{ number_format($totalActual, 2) }}</td>
                <td class="{{ ($totalBudget - $totalActual) < 0 ? 'over-budget' : '' }}">
                    {{ number_format($totalBudget - $totalActual, 2) }}
                </td>
                <td>{{ $totalBudget > 0 ? round(($totalActual / $totalBudget) * 100, 2) : 0 }}%</td>
            </tr>
        </tfoot>
    </table>

    <div className="summary">
        <p>Report Generated on: {{ date('Y-m-d H:i:s') }}</p>
    </div>
</body>
</html>

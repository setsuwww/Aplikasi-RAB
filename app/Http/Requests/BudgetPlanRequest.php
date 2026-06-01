<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class BudgetPlanRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $id = $this->route('budget_plan')?->id;

        return [
            'budget_period_id' => [
                'required',
                'exists:budget_periods,id',
                Rule::unique('budget_plans')->where(function ($query) {
                    return $query->where('budget_category_id', $this->budget_category_id);
                })->ignore($id),
            ],
            'budget_category_id' => 'required|exists:budget_categories,id',
            'planned_amount' => 'required|numeric|min:0',
            'notes' => 'nullable|string',
        ];
    }

    public function messages(): array
    {
        return [
            'budget_period_id.unique' => 'A budget plan for this category already exists in the selected period.',
        ];
    }
}

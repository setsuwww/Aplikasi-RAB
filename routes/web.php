<?php

use App\Http\Controllers\BudgetCategoryController;
use App\Http\Controllers\BudgetPeriodController;
use App\Http\Controllers\BudgetPlanController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\ExpenseController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\ReportController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get("/", function () {
    return Inertia::render("Welcome", [
        "canLogin" => Route::has("login"),
        "canRegister" => Route::has("register"),
        "laravelVersion" => Application::VERSION,
        "phpVersion" => PHP_VERSION,
    ]);
});

Route::middleware(["auth", "verified"])->group(function () {
    Route::get("/dashboard", [DashboardController::class, "index"])->name(
        "dashboard",
    );
    Route::get("/monitoring", [DashboardController::class, "monitoring"])->name(
        "monitoring",
    );

    Route::resource("budget-periods", BudgetPeriodController::class);

    Route::resource("budget-categories", BudgetCategoryController::class);
    Route::resource("budget-plans", BudgetPlanController::class);
    Route::resource("expenses", ExpenseController::class);

    Route::get("/reports", [ReportController::class, "index"])->name(
        "reports.index",
    );
    Route::get("/reports/excel", [
        ReportController::class,
        "exportExcel",
    ])->name("reports.excel");
    Route::get("/reports/pdf", [ReportController::class, "exportPdf"])->name(
        "reports.pdf",
    );
});

Route::middleware("auth")->group(function () {
    Route::get("/profile", [ProfileController::class, "edit"])->name(
        "profile.edit",
    );
    Route::patch("/profile", [ProfileController::class, "update"])->name(
        "profile.update",
    );
    Route::delete("/profile", [ProfileController::class, "destroy"])->name(
        "profile.destroy",
    );
});

require __DIR__ . "/auth.php";

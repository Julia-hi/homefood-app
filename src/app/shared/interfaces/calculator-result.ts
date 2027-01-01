export interface CalculatorResult {
  bmr: number;
  tdee: number;
  targetCalories: number;
  macros: {
    protein: number;
    fat: number;
    carbohydrates: number;
  };
}

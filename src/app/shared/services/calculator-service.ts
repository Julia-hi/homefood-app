import { Injectable } from '@angular/core';
import { CalculatorInput } from '../interfaces/calculator-input';
import { CalculatorResult } from '../interfaces/calculator-result';

@Injectable({
  providedIn: 'root'
})
export class CalculatorService {

  calculate(input: CalculatorInput): CalculatorResult {

    const { sex, age, weight, height,
            activityFactor, goal } = input;

    const bmr =
      10 * weight +
      6.25 * height -
      5 * age +
      (sex === 'male' ? 5 : -161);

    const tdee = bmr * activityFactor;

    const goalFactors = {
      loss: 0.85,
      maintain: 1,
      gain: 1.10
    };

    const targetCalories = tdee * goalFactors[goal];

    const proteinFactor = {
      loss: 1.6,
      maintain: 1.4,
      gain: 1.8
    };

    const protein = weight * proteinFactor[goal];
    const fat = (targetCalories * 0.28) / 9;

    const carbohydrates =
      (targetCalories - protein * 4 - fat * 9) / 4;

    return {
      bmr: Math.round(bmr),
      tdee: Math.round(tdee),
      targetCalories: Math.round(targetCalories),
      macros: {
        protein: Math.round(protein),
        fat: Math.round(fat),
        carbohydrates: Math.round(carbohydrates)
      }
    };
  }
}

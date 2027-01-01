export interface CalculatorInput {
  sex: 'male' | 'female';
  age: number;
  weight: number;
  height: number;
  activityFactor: number;
  goal: 'loss' | 'maintain' | 'gain';
}
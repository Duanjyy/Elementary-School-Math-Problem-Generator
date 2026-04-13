import { Difficulty, MathProblem } from '../types';

export function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function randomItem<T>(arr: T[]): T {
  return arr[randomInt(0, arr.length - 1)];
}

export function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}

export function simplifyFraction(num: number, den: number): [number, number] {
  const common = gcd(Math.abs(num), Math.abs(den));
  return [num / common, den / common];
}

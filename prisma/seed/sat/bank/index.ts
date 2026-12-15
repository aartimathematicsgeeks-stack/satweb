/**
 * Question banks: extra items for existing skills, kept out of the domain files so each file stays
 * a manageable size. Each bank file exports one SatBank named BANK.
 */
import { BANK as INFORMATION_AND_IDEAS_A } from './information-and-ideas-a';
import { BANK as INFORMATION_AND_IDEAS_B } from './information-and-ideas-b';
import { BANK as INFORMATION_AND_IDEAS_C } from './information-and-ideas-c';
import { BANK as INFORMATION_AND_IDEAS_D } from './information-and-ideas-d';
import { BANK as CRAFT_AND_STRUCTURE_A } from './craft-and-structure-a';
import { BANK as CRAFT_AND_STRUCTURE_B } from './craft-and-structure-b';
import { BANK as CRAFT_AND_STRUCTURE_C } from './craft-and-structure-c';
import { BANK as CRAFT_AND_STRUCTURE_D } from './craft-and-structure-d';
import { BANK as EXPRESSION_OF_IDEAS_A } from './expression-of-ideas-a';
import { BANK as EXPRESSION_OF_IDEAS_B } from './expression-of-ideas-b';
import { BANK as EXPRESSION_OF_IDEAS_C } from './expression-of-ideas-c';
import { BANK as EXPRESSION_OF_IDEAS_D } from './expression-of-ideas-d';
import { BANK as STANDARD_ENGLISH_CONVENTIONS_A } from './standard-english-conventions-a';
import { BANK as STANDARD_ENGLISH_CONVENTIONS_B } from './standard-english-conventions-b';
import { BANK as STANDARD_ENGLISH_CONVENTIONS_C } from './standard-english-conventions-c';
import { BANK as STANDARD_ENGLISH_CONVENTIONS_D } from './standard-english-conventions-d';
import { BANK as ALGEBRA_A } from './algebra-a';
import { BANK as ALGEBRA_B } from './algebra-b';
import { BANK as ALGEBRA_C } from './algebra-c';
import { BANK as ALGEBRA_D } from './algebra-d';
import { BANK as ADVANCED_MATH_A } from './advanced-math-a';
import { BANK as ADVANCED_MATH_B } from './advanced-math-b';
import { BANK as ADVANCED_MATH_C } from './advanced-math-c';
import { BANK as ADVANCED_MATH_D } from './advanced-math-d';
import { BANK as PROBLEM_SOLVING_DATA_ANALYSIS_A } from './problem-solving-data-analysis-a';
import { BANK as PROBLEM_SOLVING_DATA_ANALYSIS_B } from './problem-solving-data-analysis-b';
import { BANK as PROBLEM_SOLVING_DATA_ANALYSIS_C } from './problem-solving-data-analysis-c';
import { BANK as PROBLEM_SOLVING_DATA_ANALYSIS_D } from './problem-solving-data-analysis-d';
import { BANK as GEOMETRY_AND_TRIGONOMETRY_A } from './geometry-and-trigonometry-a';
import { BANK as GEOMETRY_AND_TRIGONOMETRY_B } from './geometry-and-trigonometry-b';
import { BANK as GEOMETRY_AND_TRIGONOMETRY_C } from './geometry-and-trigonometry-c';
import { BANK as GEOMETRY_AND_TRIGONOMETRY_D } from './geometry-and-trigonometry-d';
import type { SatBank } from '../types';

export const SAT_BANKS: SatBank[] = [
  INFORMATION_AND_IDEAS_A,
  INFORMATION_AND_IDEAS_B,
  INFORMATION_AND_IDEAS_C,
  INFORMATION_AND_IDEAS_D,
  CRAFT_AND_STRUCTURE_A,
  CRAFT_AND_STRUCTURE_B,
  CRAFT_AND_STRUCTURE_C,
  CRAFT_AND_STRUCTURE_D,
  EXPRESSION_OF_IDEAS_A,
  EXPRESSION_OF_IDEAS_B,
  EXPRESSION_OF_IDEAS_C,
  EXPRESSION_OF_IDEAS_D,
  STANDARD_ENGLISH_CONVENTIONS_A,
  STANDARD_ENGLISH_CONVENTIONS_B,
  STANDARD_ENGLISH_CONVENTIONS_C,
  STANDARD_ENGLISH_CONVENTIONS_D,
  ALGEBRA_A,
  ALGEBRA_B,
  ALGEBRA_C,
  ALGEBRA_D,
  ADVANCED_MATH_A,
  ADVANCED_MATH_B,
  ADVANCED_MATH_C,
  ADVANCED_MATH_D,
  PROBLEM_SOLVING_DATA_ANALYSIS_A,
  PROBLEM_SOLVING_DATA_ANALYSIS_B,
  PROBLEM_SOLVING_DATA_ANALYSIS_C,
  PROBLEM_SOLVING_DATA_ANALYSIS_D,
  GEOMETRY_AND_TRIGONOMETRY_A,
  GEOMETRY_AND_TRIGONOMETRY_B,
  GEOMETRY_AND_TRIGONOMETRY_C,
  GEOMETRY_AND_TRIGONOMETRY_D,
];

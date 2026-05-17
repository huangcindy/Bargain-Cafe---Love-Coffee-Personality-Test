/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type OptionType = 'A' | 'B' | 'C' | 'D';

export interface Option {
  id: OptionType;
  text: string;
}

export interface Question {
  id: number;
  text: string;
  options: Option[];
}

export interface Result {
  type: string;
  title: string;
  name: string;
  flavorNote: string;
  traits: string;
  image: string;
  color: string;
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Language = 'en' | 'ms' | 'bn';

export type TabType = 'remit' | 'vault' | 'academy' | 'business' | 'tribute';

export interface ExchangeRate {
  rate: number;
  fee: number;
  deliveryTime: string;
}

export interface QuizQuestion {
  id: number;
  question: Record<Language, string>;
  options: Record<Language, string[]>;
  correctIndex: number;
  explanation: Record<Language, string>;
}

export interface AcademyModule {
  id: string;
  title: Record<Language, string>;
  duration: string;
  level: string;
  description: Record<Language, string>;
  lessons: {
    title: Record<Language, string>;
    content: Record<Language, string>;
  }[];
  quiz: QuizQuestion[];
}

export interface TransactionSimulation {
  id: string;
  senderName: string;
  recipientName: string;
  amountMYR: number;
  amountBDT: number;
  step: 'idle' | 'encrypting' | 'zkp_generating' | 'tunneling' | 'disbursing' | 'completed';
  encryptedPayload?: string;
  proofHash?: string;
  timestamp: string;
}

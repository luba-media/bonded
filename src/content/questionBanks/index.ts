import relationshipIdentity from './relationship_identity.json';

export interface QuestionBankQuestion {
  questionId: string;
  dimensionKey: string;
  reverse: boolean;
  contexts: string[];
  leftLabel: string;
  rightLabel: string;
  statementMe: string;
  statementPersonDefault: string;
  statementPersonVariants: Record<string, string>;
}

export interface QuestionBank {
  moduleKey: string;
  questions: QuestionBankQuestion[];
}

export const questionBanks: Record<string, QuestionBank> = {
  relationship_identity: relationshipIdentity as QuestionBank,
};

export const getQuestionBank = (moduleKey: string): QuestionBank | undefined => {
  return questionBanks[moduleKey];
};

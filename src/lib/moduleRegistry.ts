export interface DimensionConfig {
  key: string;
  name: string;
  lowLabel: string;
  highLabel: string;
}

export interface ModuleConfig {
  moduleKey: string;
  uiName: string;
  shortBenefit: string;
  questionCount: number;
  recommendedContexts: string[];
  hiddenByDefaultInContexts: string[];
  dimensions: DimensionConfig[];
  infoContent: string;
}

export const moduleRegistry: ModuleConfig[] = [
  {
    moduleKey: "relationship_identity",
    uiName: "Relationship Identity Map",
    shortBenefit: "Get a comprehensive picture of your relationship's identity and dynamics",
    questionCount: 60,
    recommendedContexts: ["romantic"],
    hiddenByDefaultInContexts: ["family", "friend", "work", "ex", "other"],
    dimensions: [
      { key: "purpose", name: "Relationship purpose", lowLabel: "Undefined", highLabel: "Clear purpose" },
      { key: "self_needs", name: "Your needs", lowLabel: "Rarely expressed", highLabel: "Clearly expressed" },
      { key: "partner_needs", name: "Partner needs", lowLabel: "Less attuned", highLabel: "Highly attentive" },
      { key: "mutual_influence", name: "Mutual influence", lowLabel: "Little influence", highLabel: "Significant influence" },
      { key: "unspoken_contracts", name: "Unspoken contracts", lowLabel: "Implicit", highLabel: "Explicitly defined" },
      { key: "appreciation", name: "Appreciation", lowLabel: "Rarely expressed", highLabel: "Frequently expressed" },
      { key: "communication", name: "Communication style", lowLabel: "Indirect & subtle", highLabel: "Direct & clear" },
      { key: "criticism", name: "Reaction to criticism", lowLabel: "Sensitive & defensive", highLabel: "Constructive & receptive" },
      { key: "jealousy", name: "Jealousy & boundaries", lowLabel: "Blurred boundaries", highLabel: "Clear & secure boundaries" },
      { key: "mismatches", name: "Gaps & limits", lowLabel: "Avoids differences", highLabel: "Addresses differences" },
      { key: "responsibilities", name: "Division of responsibility", lowLabel: "Uneven", highLabel: "Balanced" },
      { key: "growth", name: "Future growth", lowLabel: "Low change orientation", highLabel: "Highly growth-oriented" }
    ],
    infoContent: "This map offers a holistic view of the dynamics of your romantic relationship. It explores the purpose of the relationship, your own and your partner's needs, unspoken contracts, responsibilities, boundaries, and growth. Through this map, you can understand your similarities and differences, the things that give you strength and the ones that challenge you, and discover ways to grow together."
  },
];

export const getModule = (moduleKey: string): ModuleConfig | undefined => {
  return moduleRegistry.find(m => m.moduleKey === moduleKey);
};

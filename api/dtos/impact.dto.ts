// Request body
export type GetImpactedDataRequest = {
  ridList: string[];
  inDomain: boolean;
};

// Minimal response shape: only what we assert on (rids)
export type GetImpactedDataResponseMinimal = {
  impactedDomainList: Array<{
    domainName?: string;
    cardModelsInDomain: Array<{
      name?: string;
      serviceCardElementList?: Array<{ rid: string }>;
      downElementList?: Array<{ rid: string }>;
    }>;
  }>;
};
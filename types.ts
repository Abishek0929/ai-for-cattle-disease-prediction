export interface Prediction {
  diseaseName: string;
  likelihood: 'High' | 'Medium' | 'Low' | string;
  description: string;
  recommendedActions: string[];
  urgency: 'Immediate' | 'High' | 'Medium' | 'Low' | string;
}

export interface FormData {
  symptoms: string;
  image?: {
    base64: string;
    mimeType: string;
  } | null;
}

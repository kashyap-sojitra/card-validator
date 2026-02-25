export interface LogEntry {
  id: string;
  cardNumber: string;
  cardHolder: string;
  expiryDate: string;
  network: string;
  valid: boolean;
  luhnCheck: boolean;
  expiryValid: boolean;
  last4: string;
  timestamp: string;
}

export interface ValidationResult {
  id: string;
  cardNumber: string;
  cardHolder: string;
  expiryDate: string;
  network: string;
  valid: boolean;
  luhnCheck: boolean;
  expiryValid: boolean;
  last4: string;
  timestamp: string;
}

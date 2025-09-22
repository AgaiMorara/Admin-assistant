// Purpose: Learn how to define data structures for our group admin system

// ===========================================
// CORE DATA MODELS
// ===========================================

// Member: Represents a person in the group
export interface Member {
  id: number;
  name: string;
  phone_number: string;          // Format: "254711000001" 
  target_monthly_amount: number;  // How much they should contribute monthly
  is_active: boolean;            // Whether they're still in the group
  created_at: string;            // When they joined (ISO date string)
}

export interface MonthlyStatus {
  id: number;
  member_id: number;             // References Member.id
  month: string;                 // Format: "2024-01"
  total_paid: number;            // How much they've paid this month (cumulative)
  target_amount: number;         // How much they should pay (copy from Member)
  status: PaymentStatus;         // Current payment status
  fine_amount: number;           // Any fines owed (10% of remaining balance)
  last_payment_date: string;     // When they last paid (ISO date string)
  transaction_count: number;     // How many payments they've made this month
  updated_at: string;            // When this record was last updated
}

// Payment Status: Enum for tracking contribution status
export type PaymentStatus = 'ahead' | 'on_track' | 'late';

// ===========================================
// API DATA TRANSFER OBJECTS (DTOs)
// ===========================================

// Data we expect to receive from external webhooks (like Buni)
export interface WebhookPayload {
  transactionReference: string;
  requestId: string;
  timestamp: string;             // Buni format: "202111110305"
  transactionAmount: string;     // Amount as string (we'll parse to number)
  customerName: string;
  customerMobileNumber: string;  // Format: "254711000000"
  narration: string;            // Description of payment
  currency: string;             // Usually "KES"
  // ... other Buni fields can be added as needed
}

// Standardized transaction data (after processing webhook)
export interface ProcessedTransaction {
  id: string;                   // Unique transaction ID we generate
  member_id: number;            // Which member made the payment
  amount: number;               // Amount paid (parsed from string)
  payment_date: Date;           // When payment was made (parsed from Buni timestamp)
  month: string;                // Which month this payment is for ("2024-01")
  transaction_reference: string; // Original reference from Buni
  narration: string;            // Payment description
  processed_at: Date;           // When we processed this transaction
  original_payload: WebhookPayload; // Store original data for audit trail
}

// ===========================================
// DATABASE QUERY INTERFACES
// ===========================================

// Result of member queries
export interface MemberWithStatus {
  member: Member;
  monthlyStatus: MonthlyStatus | null;
  summary: {
    totalPaid: number;
    targetAmount: number;
    remainingBalance: number;
    paymentPercentage: number;
    transactionCount: number;
    hasFineDue: boolean;
  };
}

// Query filters for members
export interface MemberQueryFilters {
  month?: string;               // Filter by specific month
  status?: PaymentStatus;       // Filter by payment status
  isActive?: boolean;           // Filter active/inactive members
  hasOutstandingFines?: boolean; // Filter members with fines
}

// Group summary for a specific month
export interface GroupMonthlySummary {
  month: string;
  totalMembers: number;
  totalExpected: number;        // Total amount group should collect
  totalCollected: number;       // Total amount actually collected
  collectionRate: number;       // Percentage collected (0-100)
  outstandingAmount: number;    // How much is still owed
  statusBreakdown: {
    ahead: number;              // Count of members ahead
    on_track: number;           // Count of members on track
    late: number;               // Count of members late
    no_contribution: number;    // Count of members who haven't contributed
  };
  finesSummary: {
    totalFines: number;         // Total fines owed by all members
    membersWithFines: number;   // Count of members who owe fines
  };
}
// ===========================================
// VALIDATION SCHEMAS
// ===========================================

// Schema for validating member data
export interface MemberValidationSchema {
  name: {
    required: true;
    minLength: 2;
    maxLength: 100;
    pattern?: RegExp;
  };
  phone_number: {
    required: true;
    pattern: RegExp; // Should match Kenyan phone numbers
  };
  target_monthly_amount: {
    required: true;
    minimum: 100;    // Minimum contribution
    maximum: 50000;  // Maximum contribution
  };
}

// Schema for validating webhook payloads
export interface WebhookValidationSchema {
  transactionReference: { required: true; minLength: 5 };
  customerMobileNumber: { required: true; pattern: RegExp };
  transactionAmount: { required: true; pattern: RegExp }; // Should be numeric string
  timestamp: { required: true; length: 12 }; // Buni timestamp format
}

// ===========================================
// UTILITY TYPES
// ===========================================

// API Response wrapper
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  timestamp: string;
  stage: string; // Which stage of the app generated this response
}

// Database operation result
export interface DatabaseResult<T> {
  success: boolean;
  data?: T;
  error?: string;
  rowsAffected?: number;
  operation: 'insert' | 'update' | 'delete' | 'select';
}

// Pagination info for large queries
export interface PaginationInfo {
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

// Query result with pagination
export interface PaginatedResult<T> {
  data: T[];
  pagination: PaginationInfo;
}

// ===========================================
// CONSTANTS AND ENUMS
// ===========================================

// Payment status descriptions
export const PaymentStatusDescriptions: Record<PaymentStatus, string> = {
  'ahead': 'Paid full amount on or before due date',
  'on_track': 'Either paid full amount (even if late) or partial payment within due date',
  'late': 'Partial payment after due date (fines may apply)'
};

// Default values
export const DEFAULT_VALUES = {
  DUE_DAY: 10,              // 10th of each month
  FINE_PERCENTAGE: 0.10,    // 10% fine on remaining balance
  MIN_CONTRIBUTION: 100,    // Minimum monthly contribution
  MAX_CONTRIBUTION: 50000,  // Maximum monthly contribution
  PHONE_REGEX: /^254[0-9]{9}$/, // Kenyan phone number format
} as const;

// Database table names (useful for queries)
export const TABLE_NAMES = {
  MEMBERS: 'members',
  MONTHLY_STATUS: 'member_monthly_status',
  TRANSACTIONS: 'transactions', // For future use
} as const;

// ===========================================
// HELPER TYPE FUNCTIONS
// ===========================================

// Type guard to check if a value is a valid PaymentStatus
export function isValidPaymentStatus(value: any): value is PaymentStatus {
  return typeof value === 'string' && ['ahead', 'on_track', 'late'].includes(value);
}

// Type guard to check if an object has the shape of a Member
export function isMemberLike(obj: any): obj is Member {
  return (
    typeof obj === 'object' &&
    typeof obj.id === 'number' &&
    typeof obj.name === 'string' &&
    typeof obj.phone_number === 'string' &&
    typeof obj.target_monthly_amount === 'number' &&
    typeof obj.is_active === 'boolean'
  );
}

// Type guard for webhook payloads
export function isWebhookPayloadLike(obj: any): obj is WebhookPayload {
  return (
    typeof obj === 'object' &&
    typeof obj.transactionReference === 'string' &&
    typeof obj.customerMobileNumber === 'string' &&
    typeof obj.transactionAmount === 'string' &&
    typeof obj.timestamp === 'string'
  );
}

// ===========================================
// EXPORT ALL TYPES
// ===========================================

export default {
  // Core models
  Member,
  MonthlyStatus,
  PaymentStatus,
  
  // DTOs
  WebhookPayload,
  ProcessedTransaction,
  
  // Query interfaces
  MemberWithStatus,
  MemberQueryFilters,
  GroupMonthlySummary,
  
  // Utility types
  ApiResponse,
  DatabaseResult,
  PaginatedResult,
  
  // Constants
  PaymentStatusDescriptions,
  DEFAULT_VALUES,
  TABLE_NAMES,
  
  // Type guards
  isValidPaymentStatus,
  isMemberLike,
  isWebhookPayloadLike
};

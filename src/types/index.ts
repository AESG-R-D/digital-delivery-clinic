// AESG Digital Delivery Clinic - Type Definitions
// ═══════════════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════════════
// ENUMS
// ═══════════════════════════════════════════════════════════════════

export enum UserRole {
  ENGINEER = 'ENGINEER',
  DD_ENGINEER = 'DD_ENGINEER',
  SUPER_ADMIN = 'SUPER_ADMIN',
}

export enum TicketStatus {
  SUBMITTED = 'SUBMITTED',
  ASSIGNED = 'ASSIGNED',
  IN_PROGRESS = 'IN_PROGRESS',
  WAITING_FOR_ENGINEER = 'WAITING_FOR_ENGINEER',
  WAITING_FOR_EXTERNAL = 'WAITING_FOR_EXTERNAL',
  ESCALATED = 'ESCALATED',
  RESOLVED = 'RESOLVED',
  CLOSED = 'CLOSED',
}

export enum TicketPriority {
  CRITICAL = 'CRITICAL',
  HIGH = 'HIGH',
  MEDIUM = 'MEDIUM',
  LOW = 'LOW',
}

export enum AccessRequestStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
}

export enum AutomationRequestStatus {
  SUBMITTED = 'SUBMITTED',
  UNDER_REVIEW = 'UNDER_REVIEW',
  APPROVED_FOR_DEVELOPMENT = 'APPROVED_FOR_DEVELOPMENT',
  IN_DEVELOPMENT = 'IN_DEVELOPMENT',
  TESTING = 'TESTING',
  RELEASED = 'RELEASED',
  REJECTED = 'REJECTED',
  ON_HOLD = 'ON_HOLD',
}

export enum ConsultationStatus {
  SCHEDULED = 'SCHEDULED',
  CONFIRMED = 'CONFIRMED',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
  RESCHEDULED = 'RESCHEDULED',
  NO_SHOW = 'NO_SHOW',
}

export enum MeetingType {
  TEAMS = 'TEAMS',
  IN_PERSON = 'IN_PERSON',
}

export enum ContentType {
  VIDEO = 'VIDEO',
  ARTICLE = 'ARTICLE',
  PDF = 'PDF',
  PRESENTATION = 'PRESENTATION',
  GUIDE = 'GUIDE',
  WORKSHOP = 'WORKSHOP',
  DOCUMENTATION = 'DOCUMENTATION',
}

// ═══════════════════════════════════════════════════════════════════
// USER TYPES
// ═══════════════════════════════════════════════════════════════════

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  department?: string;
  jobTitle?: string;
  avatarUrl?: string;
  isActive: boolean;
  maxCriticalTickets?: number;
  maxTotalTickets?: number;
  expertiseTags?: ExpertiseTag[];
  createdAt: Date;
  updatedAt: Date;
}

export interface ExpertiseTag {
  id: string;
  name: string;
  description?: string;
}

// ═══════════════════════════════════════════════════════════════════
// CONFIGURATION TYPES
// ═══════════════════════════════════════════════════════════════════

export interface TechnicalCategory {
  id: string;
  name: string;
  description?: string;
  icon?: string;
  isActive: boolean;
  sortOrder: number;
}

export interface Project {
  id: string;
  name: string;
  code?: string;
  client?: string;
  department?: string;
  isActive: boolean;
}

export interface PriorityRule {
  id: string;
  name: string;
  description?: string;
  questionKey: string;
  questionText: string;
  weight: number;
  options: PriorityOption[];
  isActive: boolean;
  sortOrder: number;
}

export interface PriorityOption {
  value: number;
  label: string;
}

// ═══════════════════════════════════════════════════════════════════
// TICKET TYPES
// ═══════════════════════════════════════════════════════════════════

export interface Ticket {
  id: string;
  ticketNumber: string;
  title: string;
  description: string;
  categoryId: string;
  category?: TechnicalCategory;
  priority: TicketPriority;
  status: TicketStatus;
  impactResponses?: Record<string, number>;
  impactScore?: number;
  priorityExplanation?: string;
  priorityOverridden: boolean;
  priorityOverrideReason?: string;
  priorityOverrideById?: string;
  createdById: string;
  createdBy?: User;
  assignedToId?: string;
  assignedTo?: User;
  projectId?: string;
  project?: Project;
  additionalInfo?: string;
  resolutionSummary?: string;
  remoteAssistanceUsed: boolean;
  createdAt: Date;
  updatedAt: Date;
  firstResponseAt?: Date;
  resolvedAt?: Date;
  closedAt?: Date;
  messages?: TicketMessage[];
  attachments?: Attachment[];
}

export interface TicketMessage {
  id: string;
  ticketId: string;
  authorId: string;
  author?: User;
  content: string;
  isInternal: boolean;
  createdAt: Date;
  attachments?: Attachment[];
}

export interface Attachment {
  id: string;
  filename: string;
  originalName: string;
  mimeType: string;
  size: number;
  storagePath: string;
  createdAt: Date;
}

export interface TicketAssignmentLog {
  id: string;
  ticketId: string;
  assignedToId?: string;
  assignedTo?: User;
  assignedById?: string;
  assignedBy?: User;
  reason?: string;
  isAutomatic: boolean;
  workloadAtTime?: number;
  createdAt: Date;
}

export interface TicketStatusLog {
  id: string;
  ticketId: string;
  fromStatus?: TicketStatus;
  toStatus: TicketStatus;
  changedById?: string;
  changedBy?: User;
  reason?: string;
  createdAt: Date;
}

// ═══════════════════════════════════════════════════════════════════
// ADD-IN STUDIO TYPES
// ═══════════════════════════════════════════════════════════════════

export interface AddIn {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  categoryId: string;
  category?: TechnicalCategory;
  currentVersion: string;
  versionHistory?: VersionHistoryEntry[];
  supportedSoftware: string[];
  compatibilityNotes?: string;
  iconUrl?: string;
  screenshots?: string[];
  features?: string[];
  installationGuide?: string;
  userDocumentation?: string;
  isPublished: boolean;
  isAccessRestricted: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface VersionHistoryEntry {
  version: string;
  releaseDate: string;
  notes: string;
}

export interface AccessRequest {
  id: string;
  userId: string;
  user?: User;
  addInId: string;
  addIn?: AddIn;
  status: AccessRequestStatus;
  reason?: string;
  decidedAt?: Date;
  decidedById?: string;
  decidedBy?: User;
  decisionReason?: string;
  createdAt: Date;
}

export interface AutomationRequest {
  id: string;
  requestNumber: string;
  userId: string;
  user?: User;
  title: string;
  taskDescription: string;
  currentProcess: string;
  expectedOutcome: string;
  expectedBenefit?: string;
  relatedSoftware: string[];
  projectId?: string;
  project?: Project;
  status: AutomationRequestStatus;
  adminNotes?: string;
  estimatedEffort?: string;
  attachments?: Attachment[];
  createdAt: Date;
  updatedAt: Date;
}

// ═══════════════════════════════════════════════════════════════════
// TRAINING TYPES
// ═══════════════════════════════════════════════════════════════════

export interface TrainingRequest {
  id: string;
  userId: string;
  user?: User;
  topic: string;
  relatedSoftware: string[];
  description: string;
  projectContext?: string;
  comments?: string;
  projectId?: string;
  project?: Project;
  isReviewed: boolean;
  adminNotes?: string;
  createdAt: Date;
}

export interface TrainingContent {
  id: string;
  title: string;
  slug: string;
  description: string;
  contentType: ContentType;
  contentUrl?: string;
  thumbnailUrl?: string;
  duration?: number;
  categoryId: string;
  category?: TechnicalCategory;
  tags?: string[];
  isPublished: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface ContentProgress {
  id: string;
  userId: string;
  contentId: string;
  content?: TrainingContent;
  isCompleted: boolean;
  progressPct: number;
  lastAccessedAt: Date;
  completedAt?: Date;
}

export interface Bookmark {
  id: string;
  userId: string;
  contentId: string;
  content?: TrainingContent;
  createdAt: Date;
}

// ═══════════════════════════════════════════════════════════════════
// CONSULTATION TYPES
// ═══════════════════════════════════════════════════════════════════

export interface AvailabilitySlot {
  id: string;
  specialistId: string;
  specialist?: User;
  dayOfWeek: number;
  startTime: string;
  endTime: string;
  isActive: boolean;
}

export interface Consultation {
  id: string;
  consultationNumber: string;
  engineerId: string;
  engineer?: User;
  specialistId: string;
  specialist?: User;
  scheduledAt: Date;
  duration: number;
  status: ConsultationStatus;
  meetingType: MeetingType;
  topic: string;
  description?: string;
  meetingLink?: string;
  location?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

// ═══════════════════════════════════════════════════════════════════
// NOTIFICATION TYPES
// ═══════════════════════════════════════════════════════════════════

export interface Notification {
  id: string;
  userId: string;
  type: string;
  title: string;
  message: string;
  linkUrl?: string;
  isRead: boolean;
  readAt?: Date;
  createdAt: Date;
}

// ═══════════════════════════════════════════════════════════════════
// ANALYTICS TYPES
// ═══════════════════════════════════════════════════════════════════

export interface DashboardStats {
  totalTickets: number;
  openTickets: number;
  criticalTickets: number;
  awaitingResponse: number;
  avgFirstResponseTime: number; // in minutes
  avgResolutionTime: number; // in minutes
  resolvedThisMonth: number;
  overdueTickets: number;
}

export interface TeamMemberStats {
  userId: string;
  user: User;
  assignedOpenTickets: number;
  criticalWorkload: number;
  resolvedTickets: number;
  avgResolutionTime: number;
  currentCapacity: number;
}

export interface CategoryStats {
  categoryId: string;
  category: TechnicalCategory;
  ticketCount: number;
  percentage: number;
}

// ═══════════════════════════════════════════════════════════════════
// PRIORITY CALCULATION TYPES
// ═══════════════════════════════════════════════════════════════════

export interface ImpactAssessment {
  blocking_work: number;
  team_impact: number;
  deadline_risk: number;
  workaround_available: number;
  issue_type: number;
}

export interface PriorityCalculationResult {
  priority: TicketPriority;
  score: number;
  explanation: string;
}

// ═══════════════════════════════════════════════════════════════════
// ASSIGNMENT TYPES
// ═══════════════════════════════════════════════════════════════════

export interface AssignmentCandidate {
  userId: string;
  user: User;
  expertiseScore: number;
  capacityScore: number;
  finalScore: number;
  currentWorkload: number;
  criticalWorkload: number;
  lastAssignedAt?: Date;
}

export interface AssignmentResult {
  success: boolean;
  assignedTo?: User;
  reason: string;
  candidates?: AssignmentCandidate[];
}

// ═══════════════════════════════════════════════════════════════════
// API RESPONSE TYPES
// ═══════════════════════════════════════════════════════════════════

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// ═══════════════════════════════════════════════════════════════════
// FORM TYPES
// ═══════════════════════════════════════════════════════════════════

export interface CreateTicketForm {
  title: string;
  description: string;
  categoryId: string;
  projectId?: string;
  additionalInfo?: string;
  impactResponses: ImpactAssessment;
  attachments?: File[];
}

export interface CreateAutomationRequestForm {
  title: string;
  taskDescription: string;
  currentProcess: string;
  expectedOutcome: string;
  expectedBenefit?: string;
  relatedSoftware: string[];
  projectId?: string;
  attachments?: File[];
}

export interface CreateTrainingRequestForm {
  topic: string;
  relatedSoftware: string[];
  description: string;
  projectContext?: string;
  comments?: string;
  projectId?: string;
}

export interface BookConsultationForm {
  specialistId: string;
  scheduledAt: Date;
  meetingType: MeetingType;
  topic: string;
  description?: string;
}

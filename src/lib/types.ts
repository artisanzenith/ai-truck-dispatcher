export type ID = string;
export type ISODate = string;

export type UserRole =
  | "super_admin"
  | "company_admin"
  | "dispatcher"
  | "fleet_manager"
  | "driver";

export interface User {
  id: ID;
  companyId: ID;
  name: string;
  email: string;
  role: UserRole;
  phone?: string;
  avatarUrl?: string;
  active: boolean;
  createdAt: ISODate;
  passwordHash?: string;
}

export interface Company {
  id: ID;
  name: string;
  dotNumber?: string;
  mcNumber?: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  phone: string;
  email: string;
  createdAt: ISODate;
}

export type DriverStatus = "available" | "on_duty" | "off_duty" | "inactive";

export interface Driver {
  id: ID;
  companyId: ID;
  firstName: string;
  lastName: string;
  email?: string;
  phone?: string;
  licenseNumber: string;
  licenseState: string;
  licenseClass: "A" | "B" | "C";
  cdlExpiry: ISODate;
  hireDate: ISODate;
  status: DriverStatus;
  homeAddress?: string;
  emergencyContactName?: string;
  emergencyContactPhone?: string;
  payRatePerMile?: number;
  notes?: string;
  createdAt: ISODate;
  [key: string]: unknown;
}

export type TruckStatus =
  | "available"
  | "in_use"
  | "maintenance"
  | "out_of_service";

export interface Truck {
  id: ID;
  companyId: ID;
  unitNumber: string;
  vin: string;
  make: string;
  model: string;
  year: number;
  plate: string;
  plateState: string;
  status: TruckStatus;
  mileage: number;
  engineHours?: number;
  lastInspection?: ISODate;
  nextInspectionDue?: ISODate;
  insuranceExpiry?: ISODate;
  registrationExpiry?: ISODate;
  notes?: string;
  createdAt: ISODate;
  [key: string]: unknown;
}

export type TrailerType =
  | "dry_van"
  | "reefer"
  | "flatbed"
  | "step_deck"
  | "tanker"
  | "lowboy";

export type TrailerStatus =
  | "available"
  | "in_use"
  | "maintenance"
  | "out_of_service";

export interface Trailer {
  id: ID;
  companyId: ID;
  unitNumber: string;
  vin: string;
  trailerType: TrailerType;
  make?: string;
  year?: number;
  plate?: string;
  plateState?: string;
  status: TrailerStatus;
  lengthFeet?: number;
  capacityLbs?: number;
  lastInspection?: ISODate;
  nextInspectionDue?: ISODate;
  notes?: string;
  createdAt: ISODate;
  [key: string]: unknown;
}

export interface Broker {
  id: ID;
  companyId: ID;
  name: string;
  mcNumber?: string;
  primaryContact?: string;
  email?: string;
  phone?: string;
  factoringCompany?: string;
  creditLimit?: number;
  rating?: number;
  notes?: string;
  createdAt: ISODate;
  [key: string]: unknown;
}

export type PartyType = "shipper" | "receiver" | "customer";

export interface Customer {
  id: ID;
  companyId: ID;
  name: string;
  partyType: PartyType;
  contactName?: string;
  email?: string;
  phone?: string;
  address?: string;
  city?: string;
  state?: string;
  zip?: string;
  notes?: string;
  createdAt: ISODate;
  [key: string]: unknown;
}

export type LoadStatus =
  | "draft"
  | "assigned"
  | "picked_up"
  | "in_transit"
  | "delivered"
  | "completed"
  | "cancelled";

export interface LoadStop {
  id: ID;
  sequence: number;
  type: "pickup" | "dropoff";
  customerId: ID;
  address: string;
  city: string;
  state: string;
  zip: string;
  appointmentTime?: ISODate;
  referenceNumber?: string;
  notes?: string;
}

export interface Load {
  id: ID;
  companyId: ID;
  referenceNumber: string;
  brokerId?: ID;
  customerId?: ID;
  status: LoadStatus;
  commodity: string;
  weightLbs?: number;
  equipment: TrailerType;
  rate: number;
  miles?: number;
  pickupDate?: ISODate;
  deliveryDate?: ISODate;
  driverId?: ID;
  truckId?: ID;
  trailerId?: ID;
  stops: LoadStop[];
  rateConfirmationNumber?: string;
  notes?: string;
  createdAt: ISODate;
  [key: string]: unknown;
}

export type TripStatus =
  | "planned"
  | "active"
  | "completed"
  | "cancelled";

export interface Trip {
  id: ID;
  companyId: ID;
  loadId: ID;
  driverId: ID;
  truckId: ID;
  trailerId?: ID;
  status: TripStatus;
  plannedDeparture?: ISODate;
  actualDeparture?: ISODate;
  plannedArrival?: ISODate;
  actualArrival?: ISODate;
  startOdometer?: number;
  endOdometer?: number;
  fuelCost?: number;
  tolls?: number;
  notes?: string;
  createdAt: ISODate;
}

export type DocumentType =
  | "rate_confirmation"
  | "bol"
  | "pod"
  | "insurance"
  | "permit"
  | "invoice"
  | "other";

export interface DocumentRecord {
  id: ID;
  companyId: ID;
  type: DocumentType;
  name: string;
  entityType: "load" | "driver" | "truck" | "trailer" | "company" | "customer" | "broker";
  entityId: ID;
  fileUrl: string;
  uploadedAt: ISODate;
  uploadedBy: ID;
  notes?: string;
}

export type InvoiceStatus =
  | "draft"
  | "sent"
  | "paid"
  | "overdue"
  | "void";

export interface Invoice {
  id: ID;
  companyId: ID;
  invoiceNumber: string;
  customerId: ID;
  loadIds: ID[];
  status: InvoiceStatus;
  amount: number;
  issueDate: ISODate;
  dueDate: ISODate;
  paidDate?: ISODate;
  notes?: string;
  createdAt: ISODate;
}

export type SettlementStatus =
  | "draft"
  | "pending"
  | "paid";

export interface SettlementLine {
  loadId: ID;
  referenceNumber: string;
  grossPay: number;
  miles: number;
  payRatePerMile: number;
  deductions: number;
}

export interface Settlement {
  id: ID;
  companyId: ID;
  driverId: ID;
  periodStart: ISODate;
  periodEnd: ISODate;
  status: SettlementStatus;
  lines: SettlementLine[];
  totalGross: number;
  totalDeductions: number;
  totalNet: number;
  paidDate?: ISODate;
  createdAt: ISODate;
}

export type NotificationType =
  | "load_assigned"
  | "delivery_due"
  | "document_uploaded"
  | "invoice_paid"
  | "compliance"
  | "ai_insight"
  | "system";

export interface AppNotification {
  id: ID;
  companyId: ID;
  userId?: ID;
  type: NotificationType;
  title: string;
  message: string;
  read: boolean;
  createdAt: ISODate;
}

export interface AIInsight {
  id: ID;
  companyId: ID;
  category:
    | "driver_suggestion"
    | "delay_prediction"
    | "problem"
    | "optimization"
    | "summary";
  title: string;
  detail: string;
  confidence: number;
  createdAt: ISODate;
}

export interface Database {
  company: Company;
  users: User[];
  drivers: Driver[];
  trucks: Truck[];
  trailers: Trailer[];
  brokers: Broker[];
  customers: Customer[];
  loads: Load[];
  trips: Trip[];
  documents: DocumentRecord[];
  invoices: Invoice[];
  settlements: Settlement[];
  notifications: AppNotification[];
  insights: AIInsight[];
}

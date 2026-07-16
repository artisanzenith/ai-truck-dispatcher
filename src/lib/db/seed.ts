import type { Database } from "./types";
import { hashPassword } from "../password";

const now = new Date();
const iso = (offsetDays = 0) => {
  const d = new Date(now);
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString();
};

export function seedDatabase(): Database {
  const company = {
    id: "cmp_1",
    name: "RoadRunner Logistics LLC",
    dotNumber: "2984567",
    mcNumber: "MC-1029384",
    address: "1240 Industrial Pkwy",
    city: "Columbus",
    state: "OH",
    zip: "43219",
    phone: "(614) 555-0142",
    email: "dispatch@roadrunnerlogistics.com",
    createdAt: iso(-420)
  };

  const users = [
    {
      id: "usr_1",
      companyId: "cmp_1",
      name: "Alex Morgan",
      email: "alex@roadrunnerlogistics.com",
      passwordHash: hashPassword("password123"),
      role: "company_admin" as const,
      phone: "(614) 555-0101",
      active: true,
      createdAt: iso(-400)
    },
    {
      id: "usr_2",
      companyId: "cmp_1",
      name: "Jordan Lee",
      email: "jordan@roadrunnerlogistics.com",
      passwordHash: hashPassword("password123"),
      role: "dispatcher" as const,
      phone: "(614) 555-0102",
      active: true,
      createdAt: iso(-380)
    },
    {
      id: "usr_3",
      companyId: "cmp_1",
      name: "Sam Carter",
      email: "sam@roadrunnerlogistics.com",
      passwordHash: hashPassword("password123"),
      role: "fleet_manager" as const,
      active: true,
      createdAt: iso(-300)
    }
  ];

  const drivers = [
    {
      id: "drv_1",
      companyId: "cmp_1",
      firstName: "Marcus",
      lastName: "Bennett",
      email: "marcus.b@drivermail.com",
      phone: "(330) 555-7788",
      licenseNumber: "OH1234567",
      licenseState: "OH",
      licenseClass: "A" as const,
      cdlExpiry: iso(120),
      hireDate: iso(-540),
      status: "available" as const,
      homeAddress: "88 Lakeview Dr, Akron, OH",
      emergencyContactName: "Tina Bennett",
      emergencyContactPhone: "(330) 555-7789",
      payRatePerMile: 0.62,
      notes: "Reliable long-haul driver.",
      createdAt: iso(-540)
    },
    {
      id: "drv_2",
      companyId: "cmp_1",
      firstName: "Elena",
      lastName: "Rodriguez",
      email: "elena.r@drivermail.com",
      phone: "(216) 555-3322",
      licenseNumber: "OH7654321",
      licenseState: "OH",
      licenseClass: "A" as const,
      cdlExpiry: iso(60),
      hireDate: iso(-300),
      status: "on_duty" as const,
      payRatePerMile: 0.58,
      notes: "Prefers regional runs.",
      createdAt: iso(-300)
    },
    {
      id: "drv_3",
      companyId: "cmp_1",
      firstName: "Derek",
      lastName: "Thompson",
      phone: "(419) 555-9911",
      licenseNumber: "OH9988776",
      licenseState: "OH",
      licenseClass: "A" as const,
      cdlExpiry: iso(-15),
      hireDate: iso(-200),
      status: "available" as const,
      payRatePerMile: 0.6,
      notes: "CDL expiry needs renewal.",
      createdAt: iso(-200)
    },
    {
      id: "drv_4",
      companyId: "cmp_1",
      firstName: "Priya",
      lastName: "Sharma",
      phone: "(513) 555-2210",
      licenseNumber: "OH5544332",
      licenseState: "OH",
      licenseClass: "A" as const,
      cdlExpiry: iso(200),
      hireDate: iso(-90),
      status: "off_duty" as const,
      payRatePerMile: 0.55,
      createdAt: iso(-90)
    }
  ];

  const trucks = [
    {
      id: "trk_1",
      companyId: "cmp_1",
      unitNumber: "T-101",
      vin: "1XKDP4EX5LJ123456",
      make: "Freightliner",
      model: "Cascadia",
      year: 2021,
      plate: "TRK101",
      plateState: "OH",
      status: "available" as const,
      mileage: 184500,
      lastInspection: iso(-30),
      nextInspectionDue: iso(335),
      insuranceExpiry: iso(180),
      registrationExpiry: iso(150),
      createdAt: iso(-600)
    },
    {
      id: "trk_2",
      companyId: "cmp_1",
      unitNumber: "T-102",
      vin: "3AKJHHDR8MSAB7890",
      make: "Kenworth",
      model: "T680",
      year: 2022,
      plate: "TRK102",
      plateState: "OH",
      status: "in_use" as const,
      mileage: 121000,
      lastInspection: iso(-20),
      nextInspectionDue: iso(345),
      insuranceExpiry: iso(220),
      registrationExpiry: iso(160),
      createdAt: iso(-500)
    },
    {
      id: "trk_3",
      companyId: "cmp_1",
      unitNumber: "T-103",
      vin: "2FUJAHDC0BAZ32109",
      make: "Volvo",
      model: "VNL 760",
      year: 2020,
      plate: "TRK103",
      plateState: "OH",
      status: "maintenance" as const,
      mileage: 301200,
      lastInspection: iso(-200),
      nextInspectionDue: iso(-5),
      insuranceExpiry: iso(90),
      registrationExpiry: iso(80),
      notes: "Scheduled for transmission service.",
      createdAt: iso(-700)
    }
  ];

  const trailers = [
    {
      id: "trl_1",
      companyId: "cmp_1",
      unitNumber: "V-201",
      vin: "1JJV532W4LL123456",
      trailerType: "dry_van" as const,
      make: "Wabash",
      year: 2021,
      plate: "TRL201",
      plateState: "OH",
      status: "available" as const,
      lengthFeet: 53,
      capacityLbs: 45000,
      lastInspection: iso(-25),
      nextInspectionDue: iso(340),
      createdAt: iso(-500)
    },
    {
      id: "trl_2",
      companyId: "cmp_1",
      unitNumber: "R-202",
      vin: "4UZACLDT5BCV654321",
      trailerType: "reefer" as const,
      make: "Utility",
      year: 2022,
      plate: "TRL202",
      plateState: "OH",
      status: "in_use" as const,
      lengthFeet: 53,
      capacityLbs: 44000,
      lastInspection: iso(-15),
      nextInspectionDue: iso(350),
      createdAt: iso(-450)
    },
    {
      id: "trl_3",
      companyId: "cmp_1",
      unitNumber: "F-203",
      vin: "1TTF5320XLL987654",
      trailerType: "flatbed" as const,
      make: "Fontaine",
      year: 2019,
      plate: "TRL203",
      plateState: "OH",
      status: "available" as const,
      lengthFeet: 48,
      capacityLbs: 48000,
      lastInspection: iso(-40),
      nextInspectionDue: iso(325),
      createdAt: iso(-800)
    }
  ];

  const brokers = [
    {
      id: "brk_1",
      companyId: "cmp_1",
      name: "Summit Freight Partners",
      mcNumber: "MC-884521",
      primaryContact: "Kelly Brooks",
      email: "kelly@summitfreight.com",
      phone: "(312) 555-6677",
      factoringCompany: "RTS Financial",
      creditLimit: 50000,
      rating: 4.6,
      notes: "Quick pay available.",
      createdAt: iso(-200)
    },
    {
      id: "brk_2",
      companyId: "cmp_1",
      name: "Coastal Logistics Group",
      mcNumber: "MC-771203",
      primaryContact: "Brian Wu",
      email: "brian@coastallog.com",
      phone: "(904) 555-2233",
      factoringCompany: "Apex Capital",
      creditLimit: 75000,
      rating: 4.2,
      createdAt: iso(-150)
    }
  ];

  const customers = [
    {
      id: "cus_1",
      companyId: "cmp_1",
      name: "Midwest Manufacturing Co",
      partyType: "shipper" as const,
      contactName: "Tom Ellis",
      email: "tom.ellis@midwestmfg.com",
      phone: "(614) 555-9000",
      address: "500 Factory Rd",
      city: "Columbus",
      state: "OH",
      zip: "43207",
      createdAt: iso(-300)
    },
    {
      id: "cus_2",
      companyId: "cmp_1",
      name: "Sunbelt Retail Distribution",
      partyType: "receiver" as const,
      contactName: "Maria Gomez",
      email: "maria@sunbeltretail.com",
      phone: "(305) 555-1212",
      address: "900 Commerce Blvd",
      city: "Miami",
      state: "FL",
      zip: "33101",
      createdAt: iso(-280)
    },
    {
      id: "cus_3",
      companyId: "cmp_1",
      name: "Lone Star Foods",
      partyType: "customer" as const,
      contactName: "David Park",
      email: "david@lonestarfoods.com",
      phone: "(214) 555-8080",
      address: "1200 Grain St",
      city: "Dallas",
      state: "TX",
      zip: "75201",
      createdAt: iso(-250)
    }
  ];

  const loads = [
    {
      id: "lod_1",
      companyId: "cmp_1",
      referenceNumber: "LD-1001",
      brokerId: "brk_1",
      customerId: "cus_1",
      status: "in_transit" as const,
      commodity: "Packaged goods",
      weightLbs: 42000,
      equipment: "dry_van" as const,
      rate: 4200,
      miles: 1180,
      pickupDate: iso(-1),
      deliveryDate: iso(1),
      driverId: "drv_2",
      truckId: "trk_2",
      trailerId: "trl_2",
      rateConfirmationNumber: "RC-55921",
      stops: [
        {
          id: "stp_1",
          sequence: 1,
          type: "pickup" as const,
          customerId: "cus_1",
          address: "500 Factory Rd",
          city: "Columbus",
          state: "OH",
          zip: "43207",
          appointmentTime: iso(-1),
          referenceNumber: "PU-1001"
        },
        {
          id: "stp_2",
          sequence: 2,
          type: "dropoff" as const,
          customerId: "cus_2",
          address: "900 Commerce Blvd",
          city: "Miami",
          state: "FL",
          zip: "33101",
          appointmentTime: iso(1),
          referenceNumber: "DO-1001"
        }
      ],
      notes: "Reefer temp set to 34F.",
      createdAt: iso(-3)
    },
    {
      id: "lod_2",
      companyId: "cmp_1",
      referenceNumber: "LD-1002",
      brokerId: "brk_2",
      customerId: "cus_3",
      status: "assigned" as const,
      commodity: "Steel coils",
      weightLbs: 46000,
      equipment: "flatbed" as const,
      rate: 3800,
      miles: 980,
      pickupDate: iso(2),
      deliveryDate: iso(4),
      driverId: "drv_1",
      truckId: "trk_1",
      trailerId: "trl_3",
      rateConfirmationNumber: "RC-77120",
      stops: [
        {
          id: "stp_3",
          sequence: 1,
          type: "pickup" as const,
          customerId: "cus_3",
          address: "1200 Grain St",
          city: "Dallas",
          state: "TX",
          zip: "75201",
          appointmentTime: iso(2),
          referenceNumber: "PU-1002"
        }
      ],
      createdAt: iso(-1)
    },
    {
      id: "lod_3",
      companyId: "cmp_1",
      referenceNumber: "LD-1003",
      brokerId: "brk_1",
      customerId: "cus_1",
      status: "delivered" as const,
      commodity: "Consumer electronics",
      weightLbs: 38000,
      equipment: "dry_van" as const,
      rate: 3100,
      miles: 720,
      pickupDate: iso(-6),
      deliveryDate: iso(-4),
      driverId: "drv_1",
      truckId: "trk_1",
      trailerId: "trl_1",
      rateConfirmationNumber: "RC-55910",
      stops: [
        {
          id: "stp_4",
          sequence: 1,
          type: "pickup" as const,
          customerId: "cus_1",
          address: "500 Factory Rd",
          city: "Columbus",
          state: "OH",
          zip: "43207"
        },
        {
          id: "stp_5",
          sequence: 2,
          type: "dropoff" as const,
          customerId: "cus_3",
          address: "1200 Grain St",
          city: "Dallas",
          state: "TX",
          zip: "75201"
        }
      ],
      createdAt: iso(-8)
    },
    {
      id: "lod_4",
      companyId: "cmp_1",
      referenceNumber: "LD-1004",
      status: "draft" as const,
      commodity: "Automotive parts",
      weightLbs: 30000,
      equipment: "dry_van" as const,
      rate: 2600,
      miles: 540,
      stops: [],
      createdAt: iso(0)
    },
    {
      id: "lod_5",
      companyId: "cmp_1",
      referenceNumber: "LD-1005",
      brokerId: "brk_2",
      customerId: "cus_2",
      status: "completed" as const,
      commodity: "Beverages",
      weightLbs: 44000,
      equipment: "dry_van" as const,
      rate: 2950,
      miles: 860,
      pickupDate: iso(-12),
      deliveryDate: iso(-10),
      driverId: "drv_2",
      truckId: "trk_2",
      trailerId: "trl_1",
      rateConfirmationNumber: "RC-77105",
      stops: [],
      createdAt: iso(-14)
    }
  ];

  const trips = [
    {
      id: "trp_1",
      companyId: "cmp_1",
      loadId: "lod_1",
      driverId: "drv_2",
      truckId: "trk_2",
      trailerId: "trl_2",
      status: "active" as const,
      plannedDeparture: iso(-1),
      actualDeparture: iso(-1),
      plannedArrival: iso(1),
      startOdometer: 120900,
      fuelCost: 850,
      tolls: 120,
      createdAt: iso(-1)
    },
    {
      id: "trp_2",
      companyId: "cmp_1",
      loadId: "lod_3",
      driverId: "drv_1",
      truckId: "trk_1",
      trailerId: "trl_1",
      status: "completed" as const,
      plannedDeparture: iso(-6),
      actualDeparture: iso(-6),
      plannedArrival: iso(-4),
      actualArrival: iso(-4),
      startOdometer: 183200,
      endOdometer: 183920,
      fuelCost: 540,
      tolls: 80,
      createdAt: iso(-6)
    }
  ];

  const documents = [
    {
      id: "doc_1",
      companyId: "cmp_1",
      type: "rate_confirmation" as const,
      name: "RC-LD1001.pdf",
      entityType: "load" as const,
      entityId: "lod_1",
      fileUrl: "/docs/rc-ld1001.pdf",
      uploadedAt: iso(-3),
      uploadedBy: "usr_2",
      notes: "Signed rate con."
    },
    {
      id: "doc_2",
      companyId: "cmp_1",
      type: "bol" as const,
      name: "BOL-LD1003.pdf",
      entityType: "load" as const,
      entityId: "lod_3",
      fileUrl: "/docs/bol-ld1003.pdf",
      uploadedAt: iso(-8),
      uploadedBy: "usr_2"
    },
    {
      id: "doc_3",
      companyId: "cmp_1",
      type: "insurance" as const,
      name: "Truck-T101-Insurance.pdf",
      entityType: "truck" as const,
      entityId: "trk_1",
      fileUrl: "/docs/ins-t101.pdf",
      uploadedAt: iso(-60),
      uploadedBy: "usr_3"
    }
  ];

  const invoices = [
    {
      id: "inv_1",
      companyId: "cmp_1",
      invoiceNumber: "INV-2024-001",
      customerId: "cus_3",
      loadIds: ["lod_3"],
      status: "paid" as const,
      amount: 3100,
      issueDate: iso(-4),
      dueDate: iso(26),
      paidDate: iso(-2),
      createdAt: iso(-4)
    },
    {
      id: "inv_2",
      companyId: "cmp_1",
      invoiceNumber: "INV-2024-002",
      customerId: "cus_2",
      loadIds: ["lod_5"],
      status: "sent" as const,
      amount: 2950,
      issueDate: iso(-10),
      dueDate: iso(20),
      createdAt: iso(-10)
    },
    {
      id: "inv_3",
      companyId: "cmp_1",
      invoiceNumber: "INV-2024-003",
      customerId: "cus_1",
      loadIds: ["lod_1"],
      status: "draft" as const,
      amount: 4200,
      issueDate: iso(1),
      dueDate: iso(31),
      createdAt: iso(0)
    }
  ];

  const settlements = [
    {
      id: "stl_1",
      companyId: "cmp_1",
      driverId: "drv_1",
      periodStart: iso(-7),
      periodEnd: iso(0),
      status: "paid" as const,
      lines: [
        {
          loadId: "lod_3",
          referenceNumber: "LD-1003",
          grossPay: 4464,
          miles: 720,
          payRatePerMile: 0.62,
          deductions: 120
        }
      ],
      totalGross: 4464,
      totalDeductions: 120,
      totalNet: 4344,
      paidDate: iso(-1),
      createdAt: iso(-1)
    }
  ];

  const notifications = [
    {
      id: "ntf_1",
      companyId: "cmp_1",
      type: "load_assigned" as const,
      title: "Load assigned",
      message: "LD-1002 assigned to Marcus Bennett (T-101).",
      read: false,
      createdAt: iso(-1)
    },
    {
      id: "ntf_2",
      companyId: "cmp_1",
      type: "compliance" as const,
      title: "CDL expiry alert",
      message: "Derek Thompson's CDL expires in 15 days.",
      read: false,
      createdAt: iso(0)
    },
    {
      id: "ntf_3",
      companyId: "cmp_1",
      type: "delivery_due" as const,
      title: "Delivery due",
      message: "LD-1001 is due for delivery tomorrow in Miami, FL.",
      read: false,
      createdAt: iso(0)
    },
    {
      id: "ntf_4",
      companyId: "cmp_1",
      type: "invoice_paid" as const,
      title: "Invoice paid",
      message: "INV-2024-001 was marked as paid.",
      read: true,
      createdAt: iso(-2)
    }
  ];

  const insights = [
    {
      id: "ins_1",
      companyId: "cmp_1",
      category: "driver_suggestion" as const,
      title: "Suggested driver for LD-1004",
      detail:
        "Priya Sharma is off-duty and available. Assigning her to LD-1004 keeps utilization balanced across the fleet.",
      confidence: 0.82,
      createdAt: iso(0)
    },
    {
      id: "ins_2",
      companyId: "cmp_1",
      category: "delay_prediction" as const,
      title: "Potential delay on LD-1001",
      detail:
        "Weather alerts along I-75 in Georgia suggest a 3-4 hour delay risk for the Miami delivery.",
      confidence: 0.67,
      createdAt: iso(0)
    },
    {
      id: "ins_3",
      companyId: "cmp_1",
      category: "problem" as const,
      title: "Compliance risk detected",
      detail:
        "Derek Thompson's CDL expires soon. Renew before next dispatch to avoid out-of-service violations.",
      confidence: 0.95,
      createdAt: iso(0)
    },
    {
      id: "ins_4",
      companyId: "cmp_1",
      category: "optimization" as const,
      title: "Fleet utilization insight",
      detail:
        "Two dry vans are idle while flatbed demand is rising. Consider repositioning T-101 near Dallas.",
      confidence: 0.74,
      createdAt: iso(0)
    }
  ];

  return {
    company,
    users,
    drivers,
    trucks,
    trailers,
    brokers,
    customers,
    loads,
    trips,
    documents,
    invoices,
    settlements,
    notifications,
    insights
  };
}

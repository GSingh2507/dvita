export const INITIAL_HOSPITALS = [
  {
    id: "hosp-1",
    name: "Veda Hospital & Super Specialty Hub",
    code: "VEDA",
    location: "City Centre, Durgapur, West Bengal",
    lat: 23.5204,
    lng: 87.3119,
    phone: "+91 343 254 9000",
    emergencyAvailability: "HIGH",
    departments: [
      { id: "dept-er", name: "Emergency Department (ER)", total: 20, occupied: 14, reserved: 2, available: 4 },
      { id: "dept-icu", name: "Intensive Care Unit (ICU)", total: 15, occupied: 12, reserved: 1, available: 2 },
      { id: "dept-ccu", name: "Cardiac Care Unit (CCU)", total: 10, occupied: 7, reserved: 1, available: 2 },
      { id: "dept-hdu", name: "High Dependency Unit (HDU)", total: 12, occupied: 9, reserved: 0, available: 3 },
      { id: "dept-nicu", name: "Neonatal ICU (NICU)", total: 8, occupied: 5, reserved: 1, available: 2 },
      { id: "dept-gen", name: "General Ward", total: 40, occupied: 32, reserved: 2, available: 6 },
      { id: "dept-priv", name: "Private Suite", total: 15, occupied: 11, reserved: 1, available: 3 },
      { id: "dept-iso", name: "Isolation Ward", total: 10, occupied: 6, reserved: 0, available: 4 }
    ],
    doctors: [
      { id: "doc-1", name: "Dr. Anirban Roy", spec: "Cardiologist", status: "ON_DUTY", phone: "+91 98310 11223" },
      { id: "doc-2", name: "Dr. Sunita Sharma", spec: "Emergency Medicine Specialist", status: "ON_DUTY", phone: "+91 98310 44556" },
      { id: "doc-3", name: "Dr. Rajesh Gupta", spec: "Trauma Surgeon", status: "ON_CALL", phone: "+91 98310 77889" },
      { id: "doc-4", name: "Dr. Priya Sengupta", spec: "Neurologist", status: "ON_DUTY", phone: "+91 98310 99001" }
    ],
    equipment: ["Cardiac Monitors", "12-Lead ECG", "Ventilators", "Defibrillators", "CT Scan 128-Slice", "Cath Lab"],
    rating: 4.9
  },
  {
    id: "hosp-2",
    name: "Apex Trauma & Emergency Institute",
    code: "APEX",
    location: "Benachity, Durgapur, West Bengal",
    lat: 23.5412,
    lng: 87.2915,
    phone: "+91 343 258 4321",
    emergencyAvailability: "MEDIUM",
    departments: [
      { id: "dept-er", name: "Emergency Department (ER)", total: 15, occupied: 12, reserved: 1, available: 2 },
      { id: "dept-icu", name: "Intensive Care Unit (ICU)", total: 10, occupied: 9, reserved: 0, available: 1 },
      { id: "dept-ccu", name: "Cardiac Care Unit (CCU)", total: 6, occupied: 6, reserved: 0, available: 0 },
      { id: "dept-hdu", name: "High Dependency Unit (HDU)", total: 8, occupied: 6, reserved: 1, available: 1 },
      { id: "dept-nicu", name: "Neonatal ICU (NICU)", total: 5, occupied: 4, reserved: 0, available: 1 },
      { id: "dept-gen", name: "General Ward", total: 30, occupied: 25, reserved: 2, available: 3 },
      { id: "dept-priv", name: "Private Suite", total: 10, occupied: 8, reserved: 0, available: 2 },
      { id: "dept-iso", name: "Isolation Ward", total: 6, occupied: 4, reserved: 1, available: 1 }
    ],
    doctors: [
      { id: "doc-5", name: "Dr. Vikram Sethi", spec: "Orthopedic Trauma Specialist", status: "ON_DUTY", phone: "+91 98311 22334" },
      { id: "doc-6", name: "Dr. Meenakshi Das", spec: "Critical Care Specialist", status: "ON_DUTY", phone: "+91 98311 55667" }
    ],
    equipment: ["Trauma Bay", "Ventilators", "Defibrillators", "Portable X-Ray"],
    rating: 4.7
  },
  {
    id: "hosp-3",
    name: "City Emergency Care & Critical Hub",
    code: "CITY",
    location: "Muchipara, Durgapur, West Bengal",
    lat: 23.5089,
    lng: 87.3541,
    phone: "+91 343 259 8877",
    emergencyAvailability: "HIGH",
    departments: [
      { id: "dept-er", name: "Emergency Department (ER)", total: 12, occupied: 8, reserved: 1, available: 3 },
      { id: "dept-icu", name: "Intensive Care Unit (ICU)", total: 8, occupied: 5, reserved: 1, available: 2 },
      { id: "dept-ccu", name: "Cardiac Care Unit (CCU)", total: 5, occupied: 3, reserved: 1, available: 1 },
      { id: "dept-hdu", name: "High Dependency Unit (HDU)", total: 8, occupied: 5, reserved: 0, available: 3 },
      { id: "dept-nicu", name: "Neonatal ICU (NICU)", total: 4, occupied: 2, reserved: 0, available: 2 },
      { id: "dept-gen", name: "General Ward", total: 25, occupied: 18, reserved: 1, available: 6 },
      { id: "dept-priv", name: "Private Suite", total: 8, occupied: 5, reserved: 1, available: 2 },
      { id: "dept-iso", name: "Isolation Ward", total: 5, occupied: 3, reserved: 0, available: 2 }
    ],
    doctors: [
      { id: "doc-7", name: "Dr. Sourav Banerjee", spec: "Emergency Physician", status: "ON_DUTY", phone: "+91 98312 33445" }
    ],
    equipment: ["Basic ICU Setup", "Oxygen Plant", "Defibrillator"],
    rating: 4.6
  },
  {
    id: "hosp-4",
    name: "MetroCare Multi-Specialty Hospital",
    code: "METRO",
    location: "Bidhannagar, Durgapur, West Bengal",
    lat: 23.5350,
    lng: 87.3380,
    phone: "+91 343 253 1199",
    emergencyAvailability: "MEDIUM",
    departments: [
      { id: "dept-er", name: "Emergency Department (ER)", total: 15, occupied: 11, reserved: 1, available: 3 },
      { id: "dept-icu", name: "Intensive Care Unit (ICU)", total: 12, occupied: 10, reserved: 0, available: 2 },
      { id: "dept-ccu", name: "Cardiac Care Unit (CCU)", total: 8, occupied: 6, reserved: 1, available: 1 },
      { id: "dept-hdu", name: "High Dependency Unit (HDU)", total: 10, occupied: 8, reserved: 0, available: 2 },
      { id: "dept-nicu", name: "Neonatal ICU (NICU)", total: 6, occupied: 4, reserved: 1, available: 1 },
      { id: "dept-gen", name: "General Ward", total: 35, occupied: 28, reserved: 2, available: 5 },
      { id: "dept-priv", name: "Private Suite", total: 12, occupied: 9, reserved: 1, available: 2 },
      { id: "dept-iso", name: "Isolation Ward", total: 8, occupied: 5, reserved: 1, available: 2 }
    ],
    doctors: [
      { id: "doc-8", name: "Dr. Alok Nath", spec: "General Surgeon", status: "ON_DUTY", phone: "+91 98313 44556" }
    ],
    equipment: ["Ventilators", "Defibrillators", "Dialysis Unit"],
    rating: 4.8
  }
];

// Generate Initial Granular Beds array across hospitals
export const generateInitialBeds = () => {
  const beds = [];
  INITIAL_HOSPITALS.forEach(hosp => {
    hosp.departments.forEach(dept => {
      let deptCode = dept.id.replace('dept-', '').toUpperCase();
      for (let i = 1; i <= dept.total; i++) {
        let status = 'AVAILABLE';
        if (i <= dept.occupied) {
          status = 'OCCUPIED';
        } else if (i <= dept.occupied + dept.reserved) {
          status = 'RESERVED';
        } else if (i === dept.total && i % 4 === 0) {
          status = 'CLEANING';
        }

        let bedId = `${hosp.code}-${deptCode}-${String(i).padStart(3, '0')}`;
        
        // Special reservation for demo case: VEDA-CCU-007
        let patient = null;
        let reservationId = null;
        if (bedId === 'VEDA-CCU-007') {
          status = 'AVAILABLE'; // Default to available before demo script triggers reservation!
        } else if (status === 'OCCUPIED') {
          patient = `Patient #${1000 + i}`;
        } else if (status === 'RESERVED') {
          patient = `Incoming Reservation #${2000 + i}`;
          reservationId = `RES-${hosp.code}-${100 + i}`;
        }

        beds.push({
          id: bedId,
          bedNumber: `${deptCode}-${String(i).padStart(2, '0')}`,
          hospitalId: hosp.id,
          hospitalName: hosp.name,
          departmentId: dept.id,
          departmentName: dept.name,
          status: status, // AVAILABLE, RESERVED, OCCUPIED, CLEANING, BLOCKED
          patientName: patient,
          reservationId: reservationId,
          hasVentilator: (i % 2 === 1),
          hasOxygen: true,
          hasCardiacMonitor: (deptCode === 'CCU' || deptCode === 'ICU' || i % 3 === 0),
          lastCleaned: "2026-08-21 08:30"
        });
      }
    });
  });
  return beds;
};

export const INITIAL_AMBULANCES = [
  {
    id: "amb-01",
    code: "ALS-04",
    regNumber: "WB 39 B 4821",
    type: "ALS", // Advanced Life Support
    typeName: "Advanced Life Support (ALS)",
    lat: 23.5280,
    lng: 87.3195,
    status: "AVAILABLE", // AVAILABLE, ASSIGNED, EN_ROUTE, ARRIVED, PATIENT_ONBOARD, AT_HOSPITAL, COMPLETED, MAINTENANCE, OFFLINE
    driver: "Ramesh Sharma",
    driverPhone: "+91 97321 44556",
    emt: "Paramedic Amit Ghosh",
    emtPhone: "+91 97321 77889",
    hospitalOwner: "Veda Hospital",
    equipment: ["Defibrillator", "12-Lead ECG", "Ventilator", "Oxygen Cylinder", "Suction Pump", "Emergency Med Kit"],
    readinessStatus: "READY",
    fuelLevel: "88%",
    mileage: "42,150 km",
    insuranceExpiry: "2027-03-15",
    fitnessExpiry: "2027-01-20",
    lastServiceDate: "2026-07-10"
  },
  {
    id: "amb-02",
    code: "BLS-02",
    regNumber: "WB 39 B 1102",
    type: "BLS",
    typeName: "Basic Life Support (BLS)",
    lat: 23.5150,
    lng: 87.3050,
    status: "AVAILABLE",
    driver: "Sanjay Kumar",
    driverPhone: "+91 97321 11223",
    emt: "Paramedic Suman Paul",
    emtPhone: "+91 97321 33445",
    hospitalOwner: "City Emergency Hospital",
    equipment: ["Basic First Aid", "Oxygen Cylinder", "Stretcher", "BP Monitor"],
    readinessStatus: "READY",
    fuelLevel: "75%",
    mileage: "58,200 km",
    insuranceExpiry: "2026-11-30",
    fitnessExpiry: "2026-12-15",
    lastServiceDate: "2026-06-25"
  },
  {
    id: "amb-03",
    code: "CARDIAC-01",
    regNumber: "WB 39 C 9001",
    type: "Cardiac",
    typeName: "Cardiac Care Ambulance",
    lat: 23.5390,
    lng: 87.2990,
    status: "EN_ROUTE",
    driver: "Pradeep Mukhopadhyay",
    driverPhone: "+91 97322 88990",
    emt: "Sr. Paramedic Rekha Chatterji",
    emtPhone: "+91 97322 99001",
    hospitalOwner: "Veda Hospital",
    equipment: ["Advanced Defibrillator", "Telemetry ECG", "Transport Ventilator", "Infusion Pumps", "Cardiac Meds"],
    readinessStatus: "READY",
    fuelLevel: "92%",
    mileage: "31,400 km",
    insuranceExpiry: "2027-05-10",
    fitnessExpiry: "2027-04-18",
    lastServiceDate: "2026-08-01"
  },
  {
    id: "amb-04",
    code: "ICU-03",
    regNumber: "WB 39 A 7765",
    type: "ICU",
    typeName: "Mobile ICU Unit",
    lat: 23.5020,
    lng: 87.3480,
    status: "ASSIGNED",
    driver: "Bikash Mondal",
    driverPhone: "+91 97323 12345",
    emt: "Paramedic Subhash Roy",
    emtPhone: "+91 97323 67890",
    hospitalOwner: "Apex Trauma Centre",
    equipment: ["ICU Grade Ventilator", "Multi-Para Monitor", "Syringe Pumps", "Defibrillator", "Emergency Drugs"],
    readinessStatus: "READY",
    fuelLevel: "65%",
    mileage: "69,800 km",
    insuranceExpiry: "2026-09-30",
    fitnessExpiry: "2026-10-15",
    lastServiceDate: "2026-05-18"
  },
  {
    id: "amb-05",
    code: "NEO-01",
    regNumber: "WB 39 D 3311",
    type: "Neonatal",
    typeName: "Neonatal ICU Ambulance",
    lat: 23.5310,
    lng: 87.3320,
    status: "AVAILABLE",
    driver: "Deepak Mahato",
    driverPhone: "+91 97324 11990",
    emt: "Neonatal Specialist EMT Pinki Das",
    emtPhone: "+91 97324 22881",
    hospitalOwner: "MetroCare Hospital",
    equipment: ["Transport Incubator", "Neonatal Ventilator", "Micro Infusion Pump", "Pediatric Pulse Oximeter"],
    readinessStatus: "READY",
    fuelLevel: "95%",
    mileage: "18,900 km",
    insuranceExpiry: "2027-08-20",
    fitnessExpiry: "2027-07-12",
    lastServiceDate: "2026-07-28"
  },
  {
    id: "amb-06",
    code: "BLS-05",
    regNumber: "WB 39 B 5544",
    type: "BLS",
    typeName: "Basic Life Support (BLS)",
    lat: 23.5480,
    lng: 87.2810,
    status: "OFFLINE",
    driver: "Gautam Sarkar",
    driverPhone: "+91 97325 33221",
    emt: "Paramedic Tapan Roy",
    emtPhone: "+91 97325 44332",
    hospitalOwner: "City Emergency Hospital",
    equipment: ["Stretcher", "Basic First Aid", "Oxygen Tank"],
    readinessStatus: "MAINTENANCE_REQUIRED",
    fuelLevel: "20%",
    mileage: "88,400 km",
    insuranceExpiry: "2026-08-25", // Expiring soon alert trigger
    fitnessExpiry: "2026-09-01",
    lastServiceDate: "2026-04-10"
  }
];

export const INITIAL_DEMO_CASE = {
  id: "EMG-2026-00482",
  reservationId: "VEDA-ER-00482",
  patient: {
    name: "Rabindra Nath Sen",
    age: 62,
    gender: "Male",
    phone: "+91 98301 22998",
    locationName: "Steel Township, Zone-B, Durgapur",
    lat: 23.5320,
    lng: 87.3080,
    bloodGroup: "O+",
    allergies: "Penicillin",
    chronicConditions: "Hypertension, Type-2 Diabetes",
    currentMeds: "Amlodipine 5mg, Metformin 500mg",
    emergencyContact: "Anita Sen (Wife) - +91 98301 22999",
    abhaId: "91-4821-9023-1184"
  },
  emergencyCategory: "Suspected Cardiac Emergency",
  symptoms: "Severe crushing chest pain radiating to left arm, acute shortness of breath, heavy sweating (diaphoresis).",
  patientCount: 1,
  requiredAmbulanceType: "ALS / Cardiac",
  hospitalId: "hosp-1",
  hospitalName: "Veda Hospital & Super Specialty Hub",
  bedId: "VEDA-CCU-007",
  bedDepartment: "Cardiac Care Unit (CCU)",
  assignedDoctor: "Dr. Anirban Roy (Cardiologist)",
  ambulanceId: "amb-01",
  ambulanceCode: "ALS-04",
  driverName: "Ramesh Sharma",
  emtName: "Paramedic Amit Ghosh",
  status: "CALL_RECEIVED", // STEP STATUS
  stepIndex: 0,
  vitals: {
    hr: 112,
    bpSystolic: 145,
    bpDiastolic: 95,
    spo2: 94,
    rr: 22,
    temp: 98.6,
    glucose: 142,
    gcs: 15,
    ecgStatus: "ST Elevation detected in V2-V4 (Anteroseptal STEMI pattern)"
  },
  epcr: {
    chiefComplaint: "Crushing retrosternal chest pain for 45 minutes",
    initialAssessment: "Conscious, oriented x3, anxious, diaphoretic, mild cyanosis around lips",
    oxygenAdministered: "4 L/min via nasal cannula",
    medicationsGiven: "Aspirin 325mg chewable, Sorbitrate 5mg sublingual",
    procedures: "12-lead ECG transmuted via telemetry, IV line 18G left forearm",
    clinicalNotes: "Patient stabilized en-route. ER team alerted to prepare Cath Lab for immediate primary PCI."
  },
  billing: {
    baseFare: 1500,
    distanceKm: 8.4,
    distanceCharge: 420,
    equipmentCharges: [
      { name: "ALS Life Support Suite", cost: 1200 },
      { name: "12-Lead Telemetry ECG", cost: 500 },
      { name: "Oxygen Administration (4L/min)", cost: 350 }
    ],
    icuPrepCharge: 1000,
    taxPercentage: 5,
    totalAmount: 5218.50,
    paymentStatus: "PENDING"
  }
};

export const INITIAL_AUDIT_LOGS = [
  { id: "log-01", time: "2026-08-21 12:30:12", user: "Dispatcher / Command", action: "EMERGENCY_CALL_INITIATED", details: "Call received from +91 98301 22998 for Cardiac Emergency" },
  { id: "log-02", time: "2026-08-21 12:31:05", user: "CDSS AI Engine", action: "SMART_MATCH_CALCULATED", details: "Recommended Veda Hospital CCU-007 + ALS-04 Ambulance (Score: 98/100)" },
  { id: "log-03", time: "2026-08-21 12:31:40", user: "Dispatcher / Command", action: "BED_RESERVED", details: "Reserved Bed VEDA-CCU-007 (Reservation ID: VEDA-ER-00482)" },
  { id: "log-04", time: "2026-08-21 12:32:00", user: "System", action: "AMBULANCE_DISPATCHED", details: "ALS-04 dispatched to Steel Township, Durgapur" },
  { id: "log-05", time: "2026-08-21 12:32:30", user: "Veda Hospital ER", action: "PRE_ARRIVAL_ALERT_ACCEPTED", details: "Dr. Anirban Roy notified, Cath Lab team prepared" }
];

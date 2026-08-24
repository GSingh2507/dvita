# Sahayk — Emergency Response & Hospital Capacity Management Platform
> **Powered by GrowGlobal Strategies Pvt. Ltd.**  
> *"From Emergency Call to Emergency Room — Connected in Real Time."*

[![React 19](https://img.shields.io/badge/React-19.0-blue.svg)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.0-646CFF.svg)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.0-38BDF8.svg)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![ABDM Ready](https://img.shields.io/badge/ABDM%20%2F%20FHIR-Ready-emerald.svg)](#abdm--fhir-interoperability)

---

## 🚑 Overview

**Sahayk** is an enterprise-grade emergency healthcare operations platform. Unlike basic ambulance booking applications, Sahayk connects the entire emergency lifecycle in real time—from the moment a patient triggers an SOS call to smart ambulance dispatch, intelligent hospital selection, bed reservation, paramedic care records (ePCR), live telemetry streaming, ER pre-arrival alerts, and command centre analytics.

The core differentiator of Sahayk is its **3-Way Emergency Match Engine**:
$$\text{Best Ambulance} + \text{Best Hospital} + \text{Reserved Bed}$$

---

## 🌟 Key Role Portals

Sahayk features **8 role-based portals** accessible instantly via the top navigation switcher:

1. 📱 **Patient Mobile App**: Single-tap SOS `CALL AMBULANCE` button, fast emergency form, live trip tracking with ETA, encrypted medical profile (blood group, allergies, chronic conditions, emergency contacts), and ABHA ID storage.
2. 🚑 **Ambulance Driver App**: Active dispatch job card, pickup & destination hospital navigation, trip status lifecycle buttons (`AVAILABLE` → `ASSIGNED` → `EN_ROUTE` → `ARRIVED` → `PATIENT_ONBOARD` → `AT_HOSPITAL` → `COMPLETED`), and ambulance equipment readiness checklist.
3. 🩺 **EMT / Paramedic App**: Digital **ePCR (Electronic Patient Care Report)**, real-time live telemetry monitor with animated HTML5 `<canvas>` ECG Lead II waveform, secure ambulance-to-doctor **Telemedicine Video Call**, and offline sync buffer (`ONLINE`, `OFFLINE BUFFER`, `SYNCING`, `SYNCED`).
4. 🏥 **Hospital ER Department Dashboard**: Incoming emergency pre-arrival alert drawer with 16-minute countdown timer, STEMI triage summary, assigned bed (`VEDA-CCU-007`), doctor notification, and digital patient handover confirmation.
5. 🛏️ **Hospital Bed Capacity Command Centre**: Real-time department bed grid across ER, ICU, CCU, HDU, NICU, General Ward, Private Suite, and Isolation Ward. Status lifecycle transitions (`AVAILABLE` → `RESERVED` → `OCCUPIED` → `CLEANING` → `AVAILABLE`).
6. 🎯 **Dispatcher / Command Centre**: Dark-mode telemetry dashboard with integrated live GIS map (CartoDB dark matte tiles, color-coded ambulance markers, active route polylines), triage queue, and the **Emergency Match™** visual recommendation card.
7. 🏢 **Hospital Administrator**: Fleet compliance registry (fuel levels, mileage, insurance expiry alerts, fitness certificates), hospital load metrics, and HIS/EMR integration status.
8. 👑 **Super Admin Dashboard**: AI bed & demand forecasting models, GIS incident heatmap, step-by-step incident replay timeline audit, ABDM/FHIR Interoperability Hub, GST-compliant digital billing invoice generator, and security RBAC audit logs.

---

## ⚡ Interactive Demo Scenario Walkthrough

Sahayk includes an embedded **Scenario Controller Bar** that executes the full 11-step emergency workflow of a 62-year-old male STEMI cardiac emergency in Durgapur:

```
[Step 0: Emergency SOS] ➔ [Step 1: Smart Match Engine] ➔ [Step 2: Reserve CCU-07 Bed]
          ➔ [Step 3: Dispatch ALS-04] ➔ [Step 4: ER Pre-Arrival Alert]
          ➔ [Step 5: ePCR & Vitals Stream] ➔ [Step 6: Telemedicine Call]
          ➔ [Step 7: Ambulance Arrival] ➔ [Step 8: Digital Handover]
          ➔ [Step 9: Bed Occupied] ➔ [Step 10: Invoice & Case Completed]
```

---

## 📁 Repository Structure

```
sahayk-emergency-platform/
├── public/
├── src/
│   ├── main.jsx                 # Vite Entry Point
│   ├── App.jsx                  # Root Layout & Role Router
│   ├── index.css                # Global Design System & Tailwind Directives
│   ├── context/
│   │   └── EmergencyContext.jsx # Central State Management Store
│   ├── data/
│   │   ├── initialData.js       # Realistic Demo Data (Hospitals, Beds, Fleet, Cases)
│   │   └── translations.js     # Multilingual Support (English, Hindi, Bengali)
│   └── components/
│       ├── common/              # Header, ScenarioBar, EmergencyMatchCard
│       ├── map/                 # LiveMap (Leaflet GIS)
│       ├── patient/             # PatientApp, EmergencyForm, MedicalProfile
│       ├── driver/              # DriverApp, ReadinessChecklist
│       ├── emt/                 # EmtApp, EpcrForm, VitalsMonitor, TelemedicineModal
│       ├── er/                  # ErDashboard, PreArrivalModal
│       ├── bed/                 # BedDashboard, BedGrid
│       ├── dispatcher/          # DispatcherDashboard, DispatchEngine
│       ├── admin/               # HospitalAdmin, FleetManagement
│       └── superadmin/          # SuperAdminDashboard, AiForecasting, IncidentReplay,
│                                # AbdmInteroperability, BillingModule, AuditLogs, GisHeatmap
├── index.html                   # Document HTML & Meta Tags
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

---

## 🚀 Quick Start & Installation

### Prerequisites
- Node.js (v18.0.0 or higher)
- npm (v9.0.0 or higher)

### Setup Steps

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-username/sahayk-emergency-platform.git
   cd sahayk-emergency-platform
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173/` in your browser.

4. **Build for production**:
   ```bash
   npm run build
   ```
   The optimized production bundle will be generated in `dist/`.

---

## 🌐 ABDM & FHIR Interoperability

Sahayk is engineered with healthcare interoperability standard interfaces:
- **ABHA Health ID Verification**: Validates patient ABHA records (`91-4821-9023-1184`).
- **HL7 FHIR R4 Payload**: Built-in JSON validator for FHIR Patient and Encounter bundles.
- **HIS / EMR API Connector**: RESTful mock adapters for hospital information systems.

---

## 🔒 Security & Compliance

- **Role-Based Access Control (RBAC)**: Strict data scoping per user persona.
- **MFA Authentication**: Multi-Factor Authentication prompt for privileged admin operations.
- **Audit Logs**: Immutable timestamped action trail for HIPAA & ISO 27001 compliance.
- **Clinical Decision Support (CDSS)**: AI recommendations operate strictly as decision support; final clinical decisions remain with authorized healthcare professionals.

---

## 📄 License & Credits

Distributed under the **MIT License**.  
Developed & Maintained by **GrowGlobal Strategies Pvt. Ltd.**

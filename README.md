# EasyLeave – SAPUI5 Leave Management System

EasyLeave is an enterprise-style **SAPUI5 / SAP Fiori Leave Management application** built using **MVC architecture** and integrated with an **OData V2 service**.

The application simulates a real-world employee leave workflow where employees can submit and manage leave requests, while managers can review, approve, or reject requests.

---

## 📸 Application Preview

### Dashboard

KPI-based dashboard showing total, pending, approved and rejected leaves along with the latest five leave requests.

![EasyLeave Dashboard](screenshots/dashboard.png)

### My Leaves

Employee-specific leave management with search, status filtering, edit and cancellation of pending requests.

![My Leaves](screenshots/my-leaves.png)

### Apply Leave

Leave application form with validation, date selection and OData-based leave creation.

![Apply Leave](screenshots/apply-leave.png)

### Manager Approval

Manager view for reviewing employee leave requests and approving or rejecting pending requests.

![Manager Approval](screenshots/manager-approval.png)

---

## 🚀 Tech Stack

- **SAPUI5**
- **SAP Fiori**
- **JavaScript (ES6)**
- **XML Views**
- **MVC Architecture**
- **OData V2**
- **SAPUI5 Mock Server**
- **JSON Mock Data**
- **CSS3**
- **Git & GitHub**

---

## ✨ Key Features

### Employee

- Apply for leave
- View employee-specific leave records
- Search and filter leaves
- Edit pending leave requests
- Cancel pending leave requests
- View cancelled leaves
- Form and date validation
- Leave status visualization

### Manager

- View all employee leave requests
- View Employee ID, Leave ID, leave type, dates and reason
- Approve or reject pending requests
- Confirmation before approval/rejection
- OData-based status updates

### Dashboard

- Total Leaves KPI
- Pending Leaves KPI
- Approved Leaves KPI
- Rejected Leaves KPI
- Latest five leave requests
- Responsive Fiori-style UI
- Custom IT-blue theme

---

## 🔌 OData V2 Integration

EasyLeave uses an **OData V2 Model** for communication between the SAPUI5 frontend and the leave management service.

Implemented OData operations:

```text
READ     → Retrieve leave records
CREATE   → Submit new leave requests
UPDATE   → Edit, approve and reject leave requests
```

---

## 🧪 Mock OData Service

For local development, EasyLeave uses the **SAPUI5 Mock Server** to simulate the backend OData service.

The mock service uses:

```text
webapp/localService/metadata.xml
webapp/localService/mockdata/LeaveSet.json
```

**Mock OData Flow**

```text
SAPUI5 Application
        ↓
    OData V2 Model
        ↓
   Mock OData Server
        ↓
 metadata.xml + LeaveSet.json
```

---

## ▶️ Run Locally

**Clone the Repository**

```bash
git clone https://github.com/PatilDevyani2003/EasyLeave-SAPUI5-OData.git
```

**Navigate to the Project**

```bash
cd EasyLeave-SAPUI5-OData
```

**Install Dependencies**

```bash
npm install
```

**Start the Application**

```bash
npm start
```

**Run with Mock OData Service**

```bash
npm run start-mock
```

The Mock Server allows the application to run locally without requiring a real SAP backend.

---

## 🔄 Application Workflow

```text
Employee
   │
   ├── Apply Leave
   │       ↓
   │   Pending Request
   │       ↓
   └── My Leaves
           │
           ↓
        Manager
        ├── Approve
        └── Reject
```

---

## 📚 SAPUI5 Concepts Demonstrated

- MVC Architecture
- OData V2 Integration
- OData CRUD Operations
- XML Views & Controllers
- Data Binding
- Expression Binding
- Routing & Navigation
- Responsive SAPUI5 Controls
- Tables & Forms
- Fragments & Dialogs
- DatePicker & Select Controls
- ObjectStatus & NumericContent
- Search & Filtering
- Form Validation
- MessageToast & MessageBox
- Busy Indicator
- SAPUI5 Mock OData Service
- Custom CSS / Fiori-style UI

---

## 🎯 Project Highlights

- Built an end-to-end SAPUI5 leave management workflow
- Integrated the frontend with an OData V2 service
- Implemented employee and manager workflows
- Implemented OData-based create and update operations
- Designed a responsive SAP Fiori-style enterprise UI
- Used Mock OData Service for backend simulation
- Implemented validation, confirmation and error-handling patterns

---

## 🔮 Future Scope

- Integration with a real SAP ABAP OData service
- SAP Fiori Launchpad deployment
- Real authentication and authorization
- Role-based backend access
- Leave balance management
- Email / notification integration

---

## 👩‍💻 Developer

**Devyani Patil**
SAPUI5 / SAP Fiori Developer
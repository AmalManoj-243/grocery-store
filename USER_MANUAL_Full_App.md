# User Manual: Vehicle Tracking & Field Management Application
**Complete User Guide — All Modules**
**Version 1.0 | March 2026**

---

## Table of Contents

1. [Overview](#1-overview)
2. [Getting Started — Login & Authentication](#2-getting-started--login--authentication)
3. [Home Screen & Navigation](#3-home-screen--navigation)
4. [Customer Visits](#4-customer-visits)
5. [Visit Plans](#5-visit-plans)
6. [CRM — Enquiry Register, Leads & Pipeline](#6-crm--enquiry-register-leads--pipeline)
7. [Easy Sales](#7-easy-sales)
8. [Product Search & Barcode Scanner](#8-product-search--barcode-scanner)
9. [Payment & Cash Collection](#9-payment--cash-collection)
10. [Purchase Management](#10-purchase-management)
11. [Inventory Management](#11-inventory-management)
12. [Stock Transfer](#12-stock-transfer)
13. [Vehicle Tracking](#13-vehicle-tracking)
14. [Vehicle Maintenance](#14-vehicle-maintenance)
15. [Staff Tracking & My Location](#15-staff-tracking--my-location)
16. [Attendance & Punching](#16-attendance--punching)
17. [KPI Dashboard](#17-kpi-dashboard)
18. [Mobile Repair (Laptop & Mobiles)](#18-mobile-repair-laptop--mobiles)
19. [Services & Spare Management](#19-services--spare-management)
20. [Market Study](#20-market-study)
21. [Task Manager](#21-task-manager)
22. [Transaction Auditing](#22-transaction-auditing)
23. [Box Inspection](#23-box-inspection)
24. [Point of Sale (POS)](#24-point-of-sale-pos)
25. [Profile & Settings](#25-profile--settings)
26. [Troubleshooting & FAQ](#26-troubleshooting--faq)

---

## 1. Overview

This application is a comprehensive mobile ERP companion designed for field teams, sales representatives, warehouse staff, service technicians, and management. It integrates directly with the **Odoo ERP** backend to provide real-time access to business data from any location.

### Key Capabilities

| Role | Primary Features |
|------|-----------------|
| Sales Representative | Customer visits, visit plans, easy sales, CRM, product search |
| Manager / Admin | Staff tracking, KPI dashboard, box inspection, purchase management, attendance |
| Service Technician | Mobile repair workflow, spare management, quick service |
| Warehouse Staff | Inventory management, stock transfer, barcode scanning |
| Finance / Accounting | Payments, cash collection, vendor bills, supplier payments |

### System Requirements
- Android or iOS smartphone
- Active internet connection
- Valid Odoo ERP user credentials

---

## 2. Getting Started — Login & Authentication

### 2.1 Launching the App
When you open the app, a **Splash Screen** appears briefly while the system loads. You are then directed to the Login screen.

### 2.2 Logging In

1. Enter your **Username** (your Odoo login email or username).
2. Enter your **Password**.
3. Tap **Login**.

> **Note:** Your credentials are the same as your Odoo ERP account credentials. Contact your administrator if you do not have login details.

### 2.3 Role-Based Access
The app automatically detects whether you are an **Admin** or a **Regular User** and adjusts the available features accordingly.

- **Admins** can see: Staff Tracking, Box Inspection, all Attendance records, and approval workflows.
- **Regular Users** see: My Location (instead of Staff Tracking) and their own data only.

### 2.4 Privacy Policy
You can view the app's Privacy Policy from the login screen before signing in.

### 2.5 Logging Out
To log out, go to **Profile** (bottom tab) → Tap **Logout**. Your session data will be cleared.

---

## 3. Home Screen & Navigation

### 3.1 Bottom Navigation Bar
The app has **5 main tabs** at the bottom of the screen:

| Tab | Description |
|-----|-------------|
| **Home** | Main menu with all feature modules |
| **Categories** | Browse product categories |
| **KPI Dashboard** | View key performance indicators |
| **My Orders** | Order history |
| **Profile** | Account info and logout |

### 3.2 Home Screen Features
- **Banner Carousel** — Swipeable promotional banners.
- **Feature Menu (Options)** — Access all major app modules from this screen.

### 3.3 Accessing Modules
From the Home screen, tap any feature icon to open that module. The main modules are grouped as follows:

- **Sales & CRM:** Easy Sales, Customer Visits, Visit Plans, CRM, Product Enquiry
- **Inventory:** Inventory Management, Stock Transfer, Barcode Scanner
- **Operations:** Vehicle Tracking, Vehicle Maintenance, Staff Tracking / My Location
- **HR:** Attendance, User Attendance
- **Purchases:** Purchase Requisition, Price Enquiry, Purchase Order, Delivery Note, Vendor Bill, Supplier Payment
- **Services:** Quick Service, Spare Management, Mobile Repair
- **Reporting:** KPI Dashboard, Market Study, Transaction Auditing, Task Manager
- **Finance:** Register Payment, Cash Collection

### 3.4 Exiting the App
Press the device **Back button twice** quickly to exit the application.

---

## 4. Customer Visits

Customer Visits allows field staff to record and track all customer interactions.

### 4.1 Viewing Customer Visits
1. From Home, tap **Customer Visits**.
2. A list of visits is displayed with customer name, date, and status.
3. Scroll down to load more visits (infinite scroll).

### 4.2 Filtering Visits
Use the filter options at the top of the list to narrow results:

| Filter | Description |
|--------|-------------|
| **Date From** | Show visits from a specific start date |
| **Date To** | Show visits up to a specific end date |
| **Customer** | Filter by a specific customer |
| **Employee** | Filter by one or more employees |
| **Department** | Filter by department |
| **Brand** | Filter by brand |

Tap the filter icon, set your criteria, and tap **Apply**.

### 4.3 Viewing Visit Details
Tap any visit in the list to open the **Visit Detail** screen. This shows:
- Customer name and contact
- Visit date and time
- Purpose and notes
- Employee who made the visit

### 4.4 Creating a New Visit
1. Tap the **+** (Add) button on the Customer Visits screen.
2. Fill in the visit form:
   - **Customer** — Select from the dropdown
   - **Visit Date** — Tap to pick a date
   - **Purpose / Notes** — Enter visit details
   - **Employee** — Assigned automatically to the logged-in user
3. Tap **Save** to record the visit.

### 4.5 Editing a Visit
1. Open the visit detail.
2. Tap the **Edit** button.
3. Modify the required fields.
4. Tap **Save**.

---

## 5. Visit Plans

Visit Plans allows sales teams to plan upcoming customer visits in advance and get them approved by a manager.

### 5.1 Viewing Visit Plans
1. From Home, tap **Visits Plan**.
2. The calendar view shows planned visits.
3. Below the calendar, visit plan cards are listed by date.

### 5.2 Plan Statuses

| Status | Meaning |
|--------|---------|
| **New** | Just created, not yet submitted |
| **Pending** | Submitted for manager approval |
| **Approved** | Approved by manager, ready to execute |

### 5.3 Creating a Visit Plan
1. Tap the **+** button on the Visit Plans screen.
2. Fill in the plan form:
   - **Customer** — Select the customer to visit
   - **Planned Date** — Pick the date from the calendar
   - **Purpose** — Enter the reason for the visit
   - **Notes** — Any additional information
3. Tap **Save**.

### 5.4 Editing a Visit Plan
1. Tap the plan you want to edit.
2. Tap **Edit**.
3. Update the required fields.
4. Tap **Save**.

### 5.5 Sending for Approval
Once your plans are ready:
1. Select the plans you want to submit (or use "Select All").
2. Tap **Send for Approval**.
3. The status changes to **Pending**.

### 5.6 Approving a Visit Plan (Admin Only)
1. Go to Visit Plans.
2. Plans with **Pending** status appear in the admin view.
3. Tap the plan to review it.
4. Tap **Approve** to approve it.
5. The status changes to **Approved**.

### 5.7 Starting a Visit from a Plan
Once a plan is approved:
1. Tap the approved plan.
2. Tap **Start Visit** to create an actual Customer Visit linked to this plan.

---

## 6. CRM — Enquiry Register, Leads & Pipeline

The CRM module manages the entire sales funnel from initial enquiry to closed deal.

### 6.1 Accessing CRM
From Home, tap **CRM**. You will see three sub-modules:
- **Enquiry Register**
- **Leads**
- **Pipeline**

---

### 6.2 Enquiry Register

#### Viewing Enquiries
- A list of all customer enquiries is shown with customer name, date, and status.

#### Creating a New Enquiry
1. Tap **+** to open the enquiry form.
2. Fill in:
   - Customer name and contact details
   - Product(s) enquired about
   - Enquiry notes
3. Tap **Save**.

#### Viewing Enquiry Details
Tap any enquiry to open the detail view with tabbed sections for information, products, and history.

#### Editing an Enquiry
Open the enquiry → Tap **Edit** → Modify fields → Tap **Save**.

---

### 6.3 Leads

#### Viewing Leads
- All sales leads are listed with lead name, assigned salesperson, and stage.

#### Creating a New Lead
1. Tap **+** to open the lead form.
2. Enter:
   - Lead title and description
   - Contact information
   - Expected revenue
   - Assigned salesperson
3. Tap **Save**.

#### Lead Detail View
Tap any lead to view full details across multiple tabs (Info, Activities, Notes).

#### Editing a Lead
Open the lead → Tap **Edit** → Update fields → Tap **Save**.

---

### 6.4 Pipeline

#### Viewing the Pipeline
- Displays sales opportunities organized by stages.
- Each card shows the opportunity name, value, and stage.

#### Creating a New Pipeline Entry
1. Tap **+**.
2. Fill in opportunity details including expected close date and value.
3. Tap **Save**.

#### Updating Pipeline Stage
Open the opportunity → Edit the **Stage** field → Save.

---

## 7. Easy Sales

Easy Sales allows field representatives to quickly create and track sales orders.

### 7.1 Viewing Sales Orders
1. From Home, tap **Easy Sales**.
2. A list of sales orders is shown with status badges.

**Order Status Badges:**

| Badge | Meaning |
|-------|---------|
| **Draft** | Order created but not confirmed |
| **Confirmed** | Order confirmed |
| **Done** | Order completed and delivered |
| **Cancelled** | Order cancelled |

**Payment Status Badges:**

| Badge | Meaning |
|-------|---------|
| **Paid** | Payment received |
| **Not Paid** | Payment pending |

### 7.2 Creating a New Sales Order
1. Tap the **+** button.
2. Select the **Customer**.
3. Add products by tapping **Add Product**:
   - Search for the product
   - Enter quantity
   - Confirm price
4. Review the order total.
5. Tap **Save** to create as Draft, or **Confirm** to confirm the order.

### 7.3 Viewing Order Details
Tap any order to see full details including:
- Customer info
- Product lines with quantities and prices
- Total amount
- Payment status and date

### 7.4 Registering Payment on a Sales Order
1. Open the confirmed sales order.
2. Tap **Register Payment**.
3. Enter payment details (amount, method, reference).
4. Tap **Confirm**.

---

## 8. Product Search & Barcode Scanner

### 8.1 Product Search
1. From Home, tap **Search Products**.
2. Type the product name in the search bar.
3. Results appear in real-time.
4. Tap a product to view details: price, stock, and description.

### 8.2 Product Categories
1. From the bottom tab, tap **Categories**.
2. Browse all product categories.
3. Tap a category to see all products within it.
4. Scroll down to load more (pagination).

### 8.3 Barcode Scanner
1. From Home, tap **Scan Barcode**.
2. Point the camera at a product barcode.
3. The app automatically identifies the product and opens its detail page.

### 8.4 Product Enquiry
1. Tap **Product Enquiry** from Home.
2. Search for a product.
3. View pricing and availability details.

---

## 9. Payment & Cash Collection

### 9.1 Register Payment
1. From Home, tap **Register Payment**.
2. Select the invoice or sales order to pay.
3. Enter:
   - Amount
   - Payment method (cash, bank transfer, etc.)
   - Payment date
   - Reference number
4. Tap **Confirm**.

### 9.2 Cash Collection
1. From Home, tap **Cash Collection** (if available to your role).
2. View the list of pending cash collections.
3. Tap a record to view details.
4. Tap **Collect** to mark as collected and enter the amount received.

---

## 10. Purchase Management

The Purchase module covers the full procurement cycle with 6 sub-modules.

### 10.1 Accessing Purchases
From Home, tap **Purchases**. Select from:

| Sub-module | Purpose |
|-----------|---------|
| Purchase Requisition | Request items to be purchased |
| Price Enquiry | Get quotes from suppliers |
| Purchase Order | Official purchase orders to suppliers |
| Delivery Note | Record goods received from suppliers |
| Vendor Bill | Record invoices received from suppliers |
| Supplier Payment | Record payments made to suppliers |

---

### 10.2 Purchase Requisition

#### Viewing Requisitions
A list of all purchase requisitions is displayed with status and date.

#### Creating a Requisition
1. Tap **+**.
2. Fill in:
   - Requesting department/person
   - Required date
   - Product lines (product, quantity, estimated price)
3. Tap **Save**.

---

### 10.3 Price Enquiry

#### Creating a Price Enquiry
1. Tap **+**.
2. Select the supplier.
3. Add product lines with quantities.
4. Tap **Save** to send the enquiry.

---

### 10.4 Purchase Order

#### Creating a Purchase Order
1. Tap **+**.
2. Select the **Vendor**.
3. Set the **Order Date**.
4. Add product lines:
   - Product name
   - Quantity
   - Unit price
5. Review the total.
6. Tap **Confirm Order**.

#### Viewing Order Details
Tap any order to view complete details with product lines and total amount.

---

### 10.5 Delivery Note (Goods Receipt)

#### Recording Received Goods
1. Open the relevant Purchase Order.
2. Tap **Receive Goods** or go to Delivery Notes and tap **+**.
3. Confirm quantities received for each product line.
4. Tap **Validate**.

---

### 10.6 Vendor Bill

#### Creating a Vendor Bill
1. Tap **+** in Vendor Bills.
2. Select the vendor.
3. Enter the bill reference and date.
4. Add product/service lines with amounts.
5. Tap **Save**.

---

### 10.7 Supplier Payment

#### Recording a Supplier Payment
1. Tap **+** in Supplier Payments.
2. Select the vendor and the bill to pay.
3. Enter:
   - Payment amount
   - Payment date
   - Payment method
4. Tap **Confirm**.

---

## 11. Inventory Management

### 11.1 Viewing Inventory
1. From Home, tap **Inventory Management**.
2. A list of inventory items (boxes/assets) is displayed.

### 11.2 Searching by Barcode
1. Tap the **Barcode** icon on the inventory screen.
2. Scan the barcode on the item.
3. The item record opens automatically.

### 11.3 Inventory Item Details
Each item record shows:
- Item name and barcode
- Responsible person
- Assigned employee
- Temporary assignee (if any)
- Current location/warehouse

### 11.4 Creating an Inventory Record
1. Tap **+**.
2. Fill in:
   - Item name
   - Barcode (or scan)
   - Responsible person
   - Assigned employee (select from dropdown)
   - Location
3. Tap **Save**.

### 11.5 Editing an Inventory Record
1. Tap the item to open details.
2. Tap **Edit**.
3. Update fields as needed.
4. Tap **Save**.

---

## 12. Stock Transfer

### 12.1 Viewing Stock Transfers
From Home, tap **Stock Transfer** to see all inter-warehouse transfers and their statuses.

### 12.2 Creating a New Transfer
1. Tap **+**.
2. Select:
   - **Source Warehouse** (where items are coming from)
   - **Destination Warehouse** (where items are going)
3. Add product lines with quantities.
4. Set the transfer date.
5. Tap **Save**.

### 12.3 Viewing Transfer Details
Tap any transfer to see full details including products, quantities, and current status.

---

## 13. Vehicle Tracking

### 13.1 Viewing Vehicle Trips
1. From Home, tap **Vehicle Tracking**.
2. Select a date using the calendar.
3. Two sections are displayed:
   - **In Progress** — Trips currently underway
   - **Completed** — Trips that have finished

### 13.2 Trip Information
Each trip card shows:
- Vehicle name and number plate
- Driver name
- Source location
- Destination location
- Start time / End time

### 13.3 Creating a New Trip
1. Tap **+**.
2. Enter:
   - Vehicle (select from list)
   - Driver
   - Source location
   - Destination
   - Start time
3. Tap **Save**.

### 13.4 Updating an In-Progress Trip
1. Tap the in-progress trip.
2. Tap **Update**.
3. Mark the trip as completed and enter the end time.
4. Tap **Save**.

---

## 14. Vehicle Maintenance

### 14.1 Viewing Maintenance Records
From Home, tap **Vehicle Maintenance** to see all maintenance records for the fleet.

### 14.2 Creating a Maintenance Record
1. Tap **+**.
2. Fill in:
   - Vehicle
   - Type of maintenance (service, repair, inspection)
   - Date
   - Description of work done
   - Cost (if applicable)
3. Tap **Save**.

### 14.3 Editing a Maintenance Record
1. Tap the record.
2. Tap **Edit**.
3. Update the required information.
4. Tap **Save**.

---

## 15. Staff Tracking & My Location

### 15.1 Staff Tracking (Admin Only)
Administrators can monitor the live location of all field staff.

1. From Home, tap **Staff Tracking**.
2. A list of staff members is shown.
3. Tap any staff member to view their current location on the map.
4. Scroll through the list for more employees.

### 15.2 My Location (Regular Users)
Non-admin users can share their own location with the office.

1. From Home, tap **My Location**.
2. Your current GPS location is shown.
3. Location is automatically shared with your manager/admin in real-time.

> **Note:** Ensure you have granted the app **Location Permission** in your phone settings for this feature to work.

---

## 16. Attendance & Punching

### 16.1 Clocking In
1. From Home, tap **Attendance**.
2. Tap **Clock In**.
3. The current timestamp is recorded as your attendance start time.

### 16.2 Clocking Out
1. Return to **Attendance**.
2. Tap **Clock Out**.
3. The system calculates your total hours for the day.

### 16.3 Viewing Your Attendance History
- Your clock-in/out records are listed by date with total hours worked each day.

### 16.4 User Attendance (Admin/Manager)
1. From Home, tap **User Attendance**.
2. View attendance records for all users.
3. Filter by date range or employee.

---

## 17. KPI Dashboard

The KPI Dashboard provides a visual overview of key performance indicators.

### 17.1 Accessing the Dashboard
Tap the **KPI Dashboard** tab in the bottom navigation bar (or from Home).

### 17.2 Pie Chart Overview
A color-coded pie chart shows the distribution of KPIs:

| Segment | Description |
|---------|-------------|
| **Assigned** | Total KPIs assigned to you |
| **Urgent** | High-priority, time-sensitive tasks |
| **Important** | High-importance KPIs |
| **Regular** | Standard tasks |
| **In Progress** | KPIs currently being worked on |
| **Completed** | KPIs finished |

### 17.3 Viewing KPI Details
- Tap any **pie chart segment** to filter and view the KPIs in that category.
- Each KPI card shows the title, target, current progress, and due date.

### 17.4 KPI Action Details
Tap a specific KPI to open the detail view showing:
- KPI description and goal
- Participants assigned
- Current status and progress
- Due date

---

## 18. Mobile Repair (Laptop & Mobiles)

This module manages the repair workflow for laptops, mobiles, and electronic devices.

### 18.1 Dashboard View
From Home, tap **Mobile Repair** to see the repair dashboard with stages:

| Stage | Description |
|-------|-------------|
| **Draft** | Device received, initial intake |
| **Inspection** | Device being diagnosed |
| **Quotation** | Repair cost being estimated |
| **Repair** | Active repair in progress |
| **Completed** | Repair finished, device ready |
| **Cancelled** | Repair cancelled |

**Statistics shown:**
- Count of devices at each stage
- Breakdown by inspection type
- Breakdown by delivery type

### 18.2 Viewing Job Cards
1. Tap any stage to see the list of devices at that stage.
2. Each job card shows:
   - Device type and model
   - Customer name
   - Date received
   - Current stage

### 18.3 Job Card Details
Tap a job card to open the detail view:
- **Diagnosis** — List of identified issues
- **Repair Steps** — Steps taken to fix the device
- **Parts Used** — Spare parts consumed during repair

### 18.4 Creating a New Job Card
1. Tap **+** on the Mobile Repair screen.
2. Enter:
   - Customer details
   - Device type (Laptop / Mobile / Other)
   - Problem description
   - Date received
3. Tap **Save**. The job card starts in **Draft** stage.

### 18.5 Moving Through Repair Stages
Open the job card → Tap the stage button to advance (e.g., Draft → Inspection → Quotation → Repair → Completed).

### 18.6 Adding Diagnosis & Repair Steps
1. Open the job card.
2. Navigate to the **Diagnosis** tab.
3. Tap **Add** to add identified issues.
4. Navigate to **Repair Steps** tab.
5. Tap **Add** to record repair actions taken.

### 18.7 Adding Parts Used
1. Open the job card.
2. Navigate to the **Products** tab.
3. Tap **Add Product** to record spare parts used.
4. Enter product name and quantity.
5. Tap **Save**.

---

## 19. Services & Spare Management

### 19.1 Services Module

#### Accessing Services
From Home, tap **Services**. Choose from:
- **Quick Service** — Create and manage service tickets
- **Spare Management** — Manage spare parts for services

#### Creating a Quick Service Ticket
1. Tap **Quick Service** → **+**.
2. Fill in:
   - Customer
   - Service type
   - Problem description
   - Assigned technician
3. Tap **Save**.

#### Service Detail View
Tap a service ticket to see tabbed details:
- Service information
- Spare parts added
- Status and updates

#### Updating a Service Ticket
Open the ticket → **Edit** → Update the status or add notes → **Save**.

#### Pickup Management
Open a completed service ticket → Tap **Mark for Pickup** when the device/item is ready for customer collection.

---

### 19.2 Spare Management

#### Accessing Spare Management
From Home, tap **Spare Management**. Three operations are available:

| Operation | Purpose |
|-----------|---------|
| **Spare Request** | Request spare parts for a job |
| **Spare Issue** | Issue spare parts from stock |
| **Spare Return** | Return unused spare parts |

#### Requesting Spare Parts
1. Tap **Spare Request** → **+**.
2. Enter:
   - Required part name
   - Quantity needed
   - Job reference
3. Tap **Save**.

#### Issuing Spare Parts
1. Tap **Spare Issue** → **+**.
2. Select the part and quantity to issue.
3. Link to the relevant job/service.
4. Tap **Confirm**.

#### Returning Spare Parts
1. Tap **Spare Return** → **+**.
2. Select the parts being returned and quantity.
3. Enter the reason for return.
4. Tap **Save**.

---

## 20. Market Study

### 20.1 Viewing Market Study Data
From Home, tap **Market Study** to view all market research entries.

### 20.2 Browsing Entries
- Entries are listed with date and subject.
- Scroll down to load more (paginated).

### 20.3 Viewing Entry Details
Tap any entry to open the full details of that market study record.

---

## 21. Task Manager

### 21.1 Viewing Tasks
From Home, tap **Task Manager** to see all assigned tasks.

### 21.2 Task Details
Tap any task to view:
- Task title and description
- Assigned to (employee)
- Due date
- Priority level
- Status

### 21.3 Updating a Task
1. Open the task.
2. Tap **Edit**.
3. Update the status or add progress notes.
4. Tap **Save**.

---

## 22. Transaction Auditing

### 22.1 Viewing Audit Logs
From Home, tap **Transaction Auditing** to see all transaction audit records.

### 22.2 Audit Record Details
Tap any audit record to view a detailed breakdown:
- Transaction type
- Date and time
- User who performed the action
- Before/after values (where applicable)

### 22.3 Creating an Audit Entry
1. Tap **+**.
2. Fill in the transaction details.
3. Tap **Save**.

---

## 23. Box Inspection

### 23.1 Starting a Box Inspection
1. From Home, tap **Box Inspection**.
2. A **confirmation dialog** appears: "Do you want to start a new inspection group?"
3. Tap **Yes** to begin.
4. A new inspection group is created.

### 23.2 Performing the Inspection
1. Scan or enter the box/item identifier.
2. Fill in inspection details for each box.
3. Mark inspection result (pass/fail/notes).

### 23.3 Completing the Inspection
Once all boxes are inspected, tap **Complete Inspection** to finalize the group.

> **Note:** Box Inspection is only available to **Admin** users.

---

## 24. Point of Sale (POS)

The POS module enables in-store or field sales transactions.

### 24.1 Starting a POS Session
1. From Home, tap the POS option.
2. **Select Order Type** (new sale, return, etc.).
3. **Select Register/Outlet** — Choose your POS register.
4. **Enter Opening Balance** — Enter the cash in the till at the start.
5. Tap **Open Session**.

### 24.2 Adding Products to Cart
1. Browse or search for products.
2. Tap a product to add it to the cart.
3. Adjust quantity using the **+/-** buttons.
4. The cart summary updates in real-time.

### 24.3 Reviewing the Cart
1. Tap the **Cart** icon to view the full order summary.
2. Review all items, quantities, and prices.
3. Apply any discounts if applicable.

### 24.4 Processing Payment
1. From the cart summary, tap **Proceed to Payment**.
2. Select the **Payment Method**:
   - Cash
   - Card
   - Bank Transfer
3. Enter the amount tendered.
4. Tap **Confirm Payment**.

### 24.5 Printing/Sharing the Receipt
After payment:
- The **Receipt Screen** appears.
- Tap **Print** to print a physical receipt.
- Tap **Share** to send the receipt digitally.

---

## 25. Profile & Settings

### 25.1 Viewing Your Profile
Tap the **Profile** tab at the bottom of the screen to view:
- Your name and photo
- Your company name
- Your warehouse assignment
- Your role (Admin / Regular User)

### 25.2 Logging Out
1. Tap **Profile**.
2. Scroll down and tap **Logout**.
3. Confirm the logout prompt.
4. You are returned to the Login screen.

---

## 26. Troubleshooting & FAQ

### Q: I cannot log in. What should I do?
- Verify your username and password are correct.
- Ensure your device has a working internet connection.
- Contact your administrator to confirm your account is active.

### Q: The app is slow or not loading data.
- Check your internet connection (Wi-Fi or mobile data).
- Pull down on the list screen to **refresh** the data.
- Close and reopen the app.

### Q: My location is not updating in Staff Tracking.
- Go to your phone **Settings → Apps → [App Name] → Permissions**.
- Ensure **Location** permission is set to **Always Allow**.

### Q: I don't see a feature mentioned in this manual.
- Some features are role-restricted. Contact your administrator if you believe you should have access.

### Q: How do I refresh data on any screen?
- Pull down on the screen (pull-to-refresh gesture) to fetch the latest data.

### Q: I made a mistake in a form. Can I edit it?
- Most records support editing. Open the record and tap **Edit**. If editing is not available, the record may be in a locked/approved state — contact your administrator.

### Q: Who do I contact for support?
- Contact your system administrator or the IT department with a description of the issue and your username.

---

*This document covers all major features of the Vehicle Tracking & Field Management Application as of Version 1.0, March 2026. Features and screens may vary slightly based on your user role and system configuration.*

---

**End of User Manual**

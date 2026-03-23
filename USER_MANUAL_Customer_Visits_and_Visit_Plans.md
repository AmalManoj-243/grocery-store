# User Manual: Customer Visits & Visit Plans
**Vehicle Tracking & Field Management Application**
**Version 1.0 | March 2026**

---

## Table of Contents

1. [Overview](#overview)
2. [Getting Started](#getting-started)
3. [Visit Plans](#visit-plans)
   - 3.1 [Viewing Visit Plans](#31-viewing-visit-plans)
   - 3.2 [Creating a Visit Plan](#32-creating-a-visit-plan)
   - 3.3 [Editing a Visit Plan](#33-editing-a-visit-plan)
   - 3.4 [Sending Plans for Approval](#34-sending-plans-for-approval)
   - 3.5 [Approving a Visit Plan (Admin)](#35-approving-a-visit-plan-admin-only)
   - 3.6 [Starting an Actual Visit from a Plan](#36-starting-an-actual-visit-from-a-plan)
4. [Customer Visits](#customer-visits)
   - 4.1 [Viewing Customer Visits](#41-viewing-customer-visits)
   - 4.2 [Filtering Visits](#42-filtering-visits)
   - 4.3 [Creating a Customer Visit](#43-creating-a-customer-visit)
   - 4.4 [Editing a Visit](#44-editing-a-visit)
   - 4.5 [Viewing Visit Details](#45-viewing-visit-details)
   - 4.6 [Marking a Visit as Done (Admin)](#46-marking-a-visit-as-done-admin-only)
5. [Visit Status Reference](#visit-status-reference)
6. [Role Permissions Summary](#role-permissions-summary)
7. [Tips & Best Practices](#tips--best-practices)
8. [Frequently Asked Questions](#frequently-asked-questions)

---

## 1. Overview

The **Customer Visits** and **Visit Plans** modules allow field employees and managers to:

- **Plan** upcoming customer visits in advance
- **Execute** and record actual visits with location data, photos, and voice notes
- **Track** approval status through a structured workflow
- **Monitor** visit history with powerful filtering tools

### How the Two Features Work Together

```
Visit Plan (schedule)  →  Approval Workflow  →  Actual Visit (execution)
     Created                Send for Approval         Convert to Visit
     (New)           →         (Pending)         →      (Approved)  →  Mark Done
```

---

## 2. Getting Started

### Accessing the Features

1. Open the application and log in.
2. From the **Home screen**, tap the **Options** menu.
3. You will see two options:
   - **Visits Plan** — for scheduling and planning future visits
   - **Customer Visits** — for recording and viewing completed or ongoing visits

> **Note:** Admin users have additional capabilities including approving plans and marking visits as done.

---

## 3. Visit Plans

A **Visit Plan** is a pre-scheduled intention to visit a customer. Plans go through an approval workflow before an actual visit is recorded.

### 3.1 Viewing Visit Plans

When you open **Visits Plan**, you will see:

| Element | Description |
|---------|-------------|
| **Calendar** | Scroll vertically to select a date and view plans for that day |
| **Plan List** | Each card shows the customer name, assigned employee, planned date, approval status, and visit status |
| **Send for Approval** button | Appears when you have plans with "New" status; sends them to the approval queue |
| **+ (FAB) button** | Opens the form to create a new visit plan |

**Approval Status Colors/Labels:**
- **New** — Just created, not yet submitted for approval
- **Pending** — Submitted and awaiting manager/admin review
- **Approved** — Approved; actual visit can now be conducted
- **Rejected** — Plan was not approved

**Visit Status:**
- **Not Visited** — Approved but visit not yet conducted
- **Visited** — The actual visit has been completed

---

### 3.2 Creating a Visit Plan

1. Tap the **+ button** (bottom right of the Visit Plans screen).
2. Fill in the following fields:

| Field | Required | Description |
|-------|----------|-------------|
| **Customer Name** | Yes | Select from the customer dropdown list |
| **Assigned To** | Yes | Select the employee who will conduct the visit (defaults to you) |
| **Date & Time** | Yes | Choose from: **Tomorrow** (auto-fills next day) or **Custom Date** (pick any date/time) |
| **Visit Purpose** | Yes | Select the reason for the visit from the dropdown |
| **Remarks** | Yes | Enter any notes or instructions for the visit |

3. Tap **Save** / **Submit** to create the plan.
4. The plan is created with status **"New"**.

---

### 3.3 Editing a Visit Plan

1. Open the Visit Plan list and tap on the plan you want to edit.
2. From the **Visit Plan Details** screen, tap the **Edit** button (pencil icon).
3. Update the desired fields (Customer, Assigned To, Date/Time, Purpose, Remarks).
4. Save your changes.

> **Note:** Only plans that have not been approved should be edited. Editing an approved plan may affect ongoing work.

---

### 3.4 Sending Plans for Approval

Once you have created one or more visit plans, you need to submit them for manager approval.

1. From the **Visit Plans** screen, tap **Send for Approval**.
2. A confirmation dialog will appear — tap **Confirm**.
3. All plans with **"New"** status will be changed to **"Pending"**.
4. The button will become disabled once all plans are in "Pending" or approved state.

> **Important:** The "Send for Approval" button is only active when you have plans with "New" status.

---

### 3.5 Approving a Visit Plan (Admin Only)

Managers/admins can review and approve pending visit plans.

1. Open the **Visit Plans** screen and tap on a plan with **"Pending"** status.
2. Review the plan details:
   - Visit Date
   - Customer Name
   - Assigned Employee
   - Visit Purpose
   - Remarks
3. Tap the **Approve** button (visible only for admin users on pending plans).
4. Confirm the approval in the dialog.
5. The plan status changes to **"Approved"**.

> **Reject Option:** If a plan needs to be declined, the admin can reject it which sets the status to "Rejected".

---

### 3.6 Starting an Actual Visit from a Plan

Once a plan is **Approved** and not yet visited:

1. Open the Visit Plan Details screen.
2. Tap the **"New Visit"** button (appears only when the plan is approved and not yet visited).
3. You will be taken to the **Create Visit** form, with the following fields automatically pre-filled from the plan:
   - Customer Name
   - Assigned Employee
   - Date & Time
   - Visit Purpose
   - Remarks
4. Complete any remaining details and submit to record the actual visit.
5. The visit plan's status will update to **"Visited"** automatically.

---

## 4. Customer Visits

A **Customer Visit** is the actual record of a completed or ongoing visit to a customer. It captures location data, photos, voice notes, and a remarks summary.

### 4.1 Viewing Customer Visits

When you open **Customer Visits**, you will see a list of visits showing:

- Customer name
- Visit date and time
- Employee name
- Location
- Visit purpose
- Status (Draft / Done)

Tap any visit to view its full details.

---

### 4.2 Filtering Visits

Use the filter options at the top of the list to narrow down visits:

| Filter | Description |
|--------|-------------|
| **From Date / To Date** | Filter visits within a specific date range |
| **Quick Presets** | Yesterday, Today, Tomorrow, This Month, Last Month, This Year |
| **Employee** | Filter by one or more employees |
| **Customer** | Filter by a specific customer |
| **Department** | Filter by employee department |
| **Brand** | Filter by brand |

To **clear all filters**, tap the **Refresh icon** in the top bar.

---

### 4.3 Creating a Customer Visit

1. Tap the **+ button** (bottom right of the Customer Visits screen).
2. The system will automatically detect your **current location** and display it on the map.
3. Fill in the form:

| Field | Required | Description |
|-------|----------|-------------|
| **Customer Name** | Yes | Select from the customer dropdown. The map will also show the customer's registered location. |
| **Visited By** | No | Defaults to your name. Can be changed to another employee. |
| **Date and Time** | Yes | Defaults to current date and time. |
| **Visit Purpose** | Yes | Select the reason for the visit. |
| **Visit Duration** | No | Select how long the visit lasted: 0–15 min, 15–30 min, 30–60 min, or More than 60 min. |
| **Remarks** | Yes | Enter a description of what happened during the visit. **Minimum 25 characters required.** |
| **Images** | No | Attach photos from the visit. Tap to add multiple images; tap the X on any image to remove it. |
| **Voice Note** | No | Record an audio note for the visit. Tap record, speak, then stop. You can delete and re-record. |

#### Location & Proximity Check

- When you select a **Customer**, the system checks your **distance from the customer's registered address**.
- A **green checkmark** means you are within 100 meters of the customer location.
- A **red warning** means you are more than 100 meters away.
- Tap **REFRESH** to update your current location reading.

> **Note:** Location data is automatically saved with the visit record for audit and tracking purposes.

4. Tap **Submit** to save the visit.
5. The visit is created with **"Draft"** status.

---

### 4.4 Editing a Visit

1. Open the visit from the list and tap the **Edit** button.
2. The following fields can be updated:

| Field | Description |
|-------|-------------|
| **Customer Name** | Change the associated customer |
| **Contact Person** | Enter the name of the person you met |
| **Contact Number** | Enter the phone number of the contact person |
| **Visit Purpose** | Update the visit reason |
| **Remarks** | Update the visit notes |

3. Save your changes.

> **Note:** Date & Time is shown but cannot be changed after creation.

---

### 4.5 Viewing Visit Details

Tap any visit in the list to see its full details:

- Date & Time
- Employee Name
- Customer Name
- Location Name
- Visit Purpose
- Status
- Remarks

#### Map View

Tap the **Map icon** (top right of the details screen) to see the exact location where the visit was recorded on an interactive map.

---

### 4.6 Marking a Visit as Done (Admin Only)

Admins can update the status of a visit to reflect its completion:

**Mark as Done:**
1. Open the Visit Details screen.
2. Tap **"Mark as Done"** (visible when status is not "Done").
3. Confirm in the dialog.
4. Status changes to **"Done"**.

**Reset to Draft:**
1. Open the Visit Details screen.
2. Tap **"Reset to Draft"** (visible when status is not "Draft").
3. Confirm in the dialog.
4. Status changes back to **"Draft"**.

---

## 5. Visit Status Reference

### Visit Plan — Approval Status

| Status | Meaning | Who Sets It |
|--------|---------|-------------|
| **New** | Plan just created | System (automatically) |
| **Pending** | Submitted for approval | Employee (Send for Approval) |
| **Approved** | Approved for execution | Admin/Manager |
| **Rejected** | Plan not approved | Admin/Manager |

### Visit Plan — Visit Status

| Status | Meaning |
|--------|---------|
| **Not Visited** | Actual visit has not been conducted yet |
| **Visited** | Actual visit has been completed and recorded |

### Customer Visit — State

| Status | Meaning | Who Sets It |
|--------|---------|-------------|
| **Draft** | Visit recorded but not finalized | System / Employee |
| **Done** | Visit verified and completed | Admin/Manager |

---

## 6. Role Permissions Summary

| Action | Employee | Admin/Manager |
|--------|----------|---------------|
| View Visit Plans | Yes | Yes |
| Create Visit Plan | Yes | Yes |
| Edit Visit Plan | Yes | Yes |
| Send for Approval | Yes | Yes |
| Approve / Reject Plan | No | Yes |
| View Customer Visits | Yes | Yes |
| Create Customer Visit | Yes | Yes |
| Edit Customer Visit | Yes | Yes |
| Mark Visit as Done | No | Yes |
| Reset Visit to Draft | No | Yes |

---

## 7. Tips & Best Practices

1. **Plan Ahead** — Create visit plans in advance so managers have time to approve before the scheduled visit date.

2. **Submit for Approval Early** — Use "Send for Approval" at least a day before the planned visit to avoid delays.

3. **Use Voice Notes** — If you are short on time, record a voice note during the visit and fill in written remarks later when editing.

4. **Enable Location Services** — Make sure your phone's GPS/location is enabled before recording visits. This ensures accurate proximity checks and location logging.

5. **Remarks Quality** — Remarks must be at least 25 characters. Write meaningful notes (e.g., "Discussed Q2 contract renewal and product pricing") for better record-keeping.

6. **Use Filters** — When reviewing many visits, use the date range and employee filters to quickly find what you need.

7. **Linked Visits** — When creating a visit from an approved plan, the two records are linked automatically. This helps management track plan-to-execution rates.

---

## 8. Frequently Asked Questions

**Q: Can I create a customer visit without a visit plan?**
Yes. Visit plans are optional. You can directly create a customer visit from the Customer Visits screen at any time.

**Q: What happens if my visit plan is rejected?**
The plan status changes to "Rejected". You will need to create a new plan or contact your manager for feedback before re-submitting.

**Q: Can I attach multiple photos to a visit?**
Yes. You can attach multiple images to a single customer visit record. Tap the image attachment area and select or capture photos.

**Q: The proximity check shows a red warning — can I still submit the visit?**
Yes, the proximity check is informational. You can still submit the visit even if you are outside the 100-meter range. However, the system records your actual GPS coordinates, which managers can review.

**Q: Can I edit a visit after submitting?**
Yes, you can edit a visit using the Edit button from the Visit Details screen, as long as it has not been marked as "Done" by an admin.

**Q: Why is the "Approve" button not visible on a visit plan?**
The Approve button is only visible to admin/manager accounts and only when the plan is in "Pending" status. If the plan is "New", it must first be sent for approval.

**Q: Can I record a voice note during a visit?**
Yes. From the Create Visit form, tap the voice note section, press Record, speak your note, and press Stop. You can listen back and delete/re-record before submitting.

**Q: How do I find visits for a specific customer?**
On the Customer Visits screen, tap the filter icon, select the **Customer** filter, and type or select the customer name. The list will show only visits for that customer.

---

*For technical support or additional assistance, please contact your system administrator.*

---
**Document Version:** 1.0
**Last Updated:** March 2026
**Application:** Vehicle Tracking & Field Management

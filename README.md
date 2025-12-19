# 🏥 Project: Medi-Script (Legacy Rescue)

## 🚨 MISSION BRIEFING
**To:** New Engineering Team
**From:** NexGen Corp Management
**Subject:** URGENT: Finish the Receipt Generator

**Situation:**
Our lead developer, "Devin," quit yesterday to become a goat farmer. He left the *Medi-Script* project in pieces. We have a client demo in 6 hours.

**The Current State:**
Devin left us three distinct components:
1.  **Frontend:** A nice-looking HTML form (but it doesn't send data anywhere).
2.  **Backend:** A Node.js server (but the API endpoints are empty).
3.  **Database:** A SQL schema (but it seems to be missing the table for actually storing receipts).

## 🎯 YOUR OBJECTIVES

### Phase 1: The Connection (Wiring)
* **Frontend:** The "Generate Receipt" button currently just logs to the console. You must write the `fetch()` logic to send the data to the Backend.
* **Backend:** The `/api/save-receipt` endpoint is empty. You must write the logic to receive the data and save it to the database.
* **Database:** The `schema.sql` is missing a table to store the actual Receipt/Transaction. You need to design and create it.

### Phase 2: The Bug Hunt (Fixes)
* **The Math Bug:** Management noticed that when we add multiple medicines, the "Total Price" calculation on the Frontend sometimes behaves weirdly (e.g., `10.50` + `20.10` becomes `30.6` instead of `30.60` or sometimes adds as strings). Fix this currency precision issue.
* **Validation:** Currently, you can submit a receipt with *zero* medicines. Block this.

### Phase 3: Innovation (The "X-Factor")
Once the system works, add **one** of the following (or your own idea):
* **AI Integration:** Use an AI API to analyze the medicines and print a "Health Tip" on the receipt (e.g., "Drinking water helps with Aspirin").
* **PDF Generation:** The backend should generate a real PDF file of the receipt and send it back to the user.
* **Email Service:** Automatically email the receipt to the patient.

---

## 🛠️ SETUP
1.  Initialize the backend: `npm init -y` and `npm install express body-parser cors sqlite3`
2.  Start server: `node server.js`
3.  Open `index.html` in your browser.

*Good luck. Don't let us down.*

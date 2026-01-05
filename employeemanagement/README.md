Employee Management System (EMS)
A modern, responsive, and real-time dashboard built to manage staff directories efficiently. This application features secure authentication, dynamic employee CRUD operations, and real-time statistics.

🚀 Project Overview
This system allows administrators to:

Manage Personnel: Add, edit, delete, and toggle the active status of employees.

Real-time Analytics: View live counts of total, active, and inactive staff.

Advanced Filtering: Search by name/email and filter by gender or status.

Responsive Design: Fully functional hamburger menu for mobile/tablet views.

Print Support: Clean, optimized table layout for physical printing/PDF export.

Secure Access: Protected routes that prevent unauthorized access to the dashboard.

🛠 Tech Stack
Frontend: React.js (Functional Components, Hooks)

Styling: Tailwind CSS (Modern, utility-first UI)

Routing: React Router DOM v6

Icons: Lucide-React

State Management: React Context API (Auth and Employee data)

💻 Steps to Run Locally
Follow these steps to get the project up and running on your local machine:

Clone the repository:

Bash

git clone https://github.com/your-username/ems-project.git
cd ems-project
Install dependencies:

Bash

npm install
Start the development server:

Bash

npm run dev
Access the App: Open your browser and navigate to http://localhost:5173 (or the port shown in your terminal).

and use mock login details:
 username: admin@admin.com, 
 password : Password@admin

🧠 Design Decisions & Assumptions
1. Persistent State
Decision: Used localStorage to persist both User Authentication and Employee data.

Reason: This ensures that refreshing the page doesn't log the user out or erase the employee list, providing a better user experience without requiring a backend database for this version.

2. Reactive Navigation
Decision: Implemented AuthContext to drive ProtectedRoute and PublicRoute.

Reason: By using Context instead of raw localStorage checks in the routes, the app reacts instantly to logout events, redirecting the user to the login page without a manual refresh.

3. Print Optimization
Decision: Used specific Tailwind print: variants (e.g., print:overflow-visible).

Reason: Standard web tables often cut off columns when printed. These custom classes ensure the table scales to fit A4 paper perfectly.

4. Search Logic
Assumption: The search functionality is case-insensitive and checks both the "Name" and "Email" fields to make finding employees faster.

5. UI/UX Consistency
Decision: Used a consistent border-radius (rounded-[2rem]) and a slate-50 to white color palette.

Reason: This creates a soft, modern "Glassmorphism" effect that looks professional and reduces eye strain.
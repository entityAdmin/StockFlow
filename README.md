# StockFlow: Intelligent Inventory & Sales Management

StockFlow is a modern, real-time inventory and sales management system designed for small to medium-sized businesses. It provides a seamless, intuitive, and powerful platform to track inventory, process sales, and gain intelligent insights into business performance.

What makes StockFlow unique is its integration of **AI-powered sales analysis** with a robust, real-time backend. This allows businesses not only to manage their day-to-day operations efficiently but also to receive actionable, data-driven recommendations to optimize their sales strategies.

---

## **Table of Contents**
1.  [Core Features](#core-features)
2.  [Non-Functional Features](#non-functional-features)
3.  [Role-Based Access Control](#role-based-access-control)
4.  [Technology Stack](#technology-stack)
5.  [System Architecture](#system-architecture)
6.  [Getting Started](#getting-started)
7.  [Design & Style Guide](#design--style-guide)

---

## **Core Features (Functional)**

### **1. Real-time Inventory Management**
- **Live Tracking:** Manage and track product stock levels in real-time. All data is synchronized instantly across all users of the same client account.
- **CRUD Operations:** Easily add, view, update, and delete products through an intuitive interface.
- **Automated Stock Status:** Products are automatically flagged as `In Stock`, `Low Stock` (<=10 items), or `Out of Stock` with clear visual badges.
- **Data Export:** Export your entire inventory list to an `.xlsx` file with a single click.
- **Search:** A quick search functionality allows you to filter through your inventory instantly.

### **2. Point of Sale (POS) System**
- **Dynamic Cart:** A dynamic and responsive cart allows for quick addition, quantity adjustment, and removal of items.
- **Product Selection:** Easily search and add products from the inventory to the cart.
- **Real-time Calculations:** Subtotal, taxes, and total are calculated automatically as the cart is modified.
- **Sale Finalization:** Process payments and record sales transactions directly into the database.

### **3. Role-Based Access Control (RBAC)**
StockFlow is built with a multi-tenant architecture, ensuring data privacy and security between different client accounts. Within each account, it supports three distinct user roles, each with a dashboard and permissions tailored to their tasks.
- **Admin:** The account owner with full access to all data, system health monitoring, and client management.
- **Client (Manager):** The primary user for a business, with access to their own company's sales, inventory, and analytics.
- **Staff:** Employees who can process sales and manage inventory but have restricted access to sensitive business analytics and settings.

### **4. AI-Powered Sales Analytics**
- **Trend Analysis:** The system leverages a custom AI flow (`analyzeSalesTrends`) to analyze historical sales data.
- **Actionable Insights:** The AI provides a summary of trends and key insights, helping business owners make informed, data-driven decisions to boost sales and optimize stock levels.
- **Dynamic Charting:** Dashboards feature interactive charts, powered by Recharts, visualizing monthly sales data and other key metrics.

### **5. Barcode/QR Code Scanning**
- The UI includes a dialog to integrate with device cameras for scanning product barcodes, streamlining the process of adding products to the cart or looking up inventory items.

---

## **Non-Functional Features**

### **1. Performance & Responsiveness**
- **Fast, Optimistic UI:** Built with **Next.js** and **React**, the UI is highly performant. Subtle animations and transitions powered by **Framer Motion** provide a smooth and fluid user experience.
- **Real-time Database:** Leveraging **Supabase's** real-time capabilities, data is synchronized across the application instantly without needing manual refreshes.

### **2. Security**
- **Authentication:** Secure authentication is handled by **Supabase Auth**.
- **Authorization & Data Isolation:** **PostgreSQL's Row Level Security (RLS)** is implemented for all tables. This is a critical security feature that ensures users can only access and modify data that they own, providing robust data isolation and privacy.
- **Role-based Permissions:** Database policies are written to enforce the permissions for Admin, Client, and Staff roles at the database level, making security easy to manage.

### **3. Scalability**
- The entire backend is powered by **Supabase**, which provides a scalable, serverless architecture. The PostgreSQL database can handle large volumes of data, and the platform can scale to support a growing number of users and transactions.

---

## **Technology Stack**
- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Backend-as-a-Service (BaaS):** Supabase
  - **Database:** Supabase Postgres
  - **Authentication:** Supabase Auth
  - **Real-time API:** Supabase Realtime
- **UI Components:** shadcn/ui
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Charting:** Recharts
- **AI Integration:** Genkit
- **Utilities:** `xlsx` for data export

---

## **System Architecture**

StockFlow is architected as a modern web application with a clear separation between the frontend and backend.

1.  **Frontend:** The frontend is a **Next.js** application that provides a static HTML shell and then hydrates into a full Single-Page Application (SPA). It communicates with the Supabase backend via the `supabase-js` client library.
2.  **Backend (Supabase):** Supabase serves as the entire backend.
    -   **Database:** A PostgreSQL database stores all application data (products, sales, users, etc.).
    -   **Authentication:** Supabase Auth handles user registration, login, and session management.
    -   **Data Access:** The frontend directly and securely queries the database using the Supabase client. Row Level Security policies ensure that these queries are safe and that users cannot access data they are not permissioned for.
3.  **AI Services (Genkit):** For complex tasks like sales analysis, the application calls a dedicated AI flow. This flow receives data from the main application, processes it, and returns structured insights.

This architecture is highly scalable, secure, and allows for rapid development and iteration.

---

## **Getting Started**

Follow these steps to get a local instance of StockFlow running.

### **Prerequisites**
- Node.js (v18 or later)
- npm or yarn
- A Supabase account (free tier is sufficient)

### **1. Clone the Repository**
```bash
git clone https://github.com/your-username/stockflow.git
cd stockflow
```

### **2. Set up Supabase**
1.  Create a new project on [Supabase](https://supabase.com/).
2.  Go to the **SQL Editor** in your Supabase dashboard.
3.  Execute the SQL script found in `docs/schema.sql` to create the necessary tables (`profiles`, `products`, `sales`, `sale_items`) and security policies.
4.  Navigate to **Project Settings > API**. Find your **Project URL** and **Project API Keys** (`anon` `public` key).

### **3. Configure Environment Variables**
Create a file named `.env.local` in the root of the project and add your Supabase credentials:
```env
NEXT_PUBLIC_SUPABASE_URL=YOUR_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
```

### **4. Install Dependencies & Run**
```bash
npm install
npm run dev
```
The application should now be running at `http://localhost:3000`.

---

## **Design & Style Guide**

StockFlow features a clean, modern, and professional user interface designed for clarity and ease of use.

-   **Primary Color:** Deep royal blue (`#24346D`)
-   **Accent Color:** Gold (`#FFD700`)
-   **Fonts:**
    -   **Headlines:** 'Poppins' for a modern, precise feel.
    -   **Body:** 'Inter' for excellent readability.
-   **UI Principles:**
    -   **Glassmorphism:** Layered panels with blurred transparency are used to create depth.
    -   **Rounded Corners:** A border radius of 8px is used on cards and modals to create a soft, friendly UI.
    -   **Micro-animations:** Subtle transitions (200-300ms) on interactive elements provide satisfying feedback.

# **App Name**: DormiTrack

## Core Features:

- Admin Authentication & Access Control: Secure login/logout for administrators using Firebase Authentication. Includes user registration, password management (with 'Forgot Password' and email verification), and a robust role-based system allowing Super Admins to manage other admin accounts and assign roles. Only authenticated administrators can access the system.
- Student Profile Management: Comprehensive CRUD (Create, Read, Update, Delete) operations for student records. Each student profile includes F.I.O, phone number, assigned floor, room number, gender, and current status (active / left). Administrators can easily add, remove, and update student information directly from the platform.
- Dormitory Floor Configuration: Flexible management of dormitory floors. Administrators can define, add, remove, and rename floors, specify gender assignments (e.g., 3rd floor for girls, others for boys), and view real-time statistics on student distribution across each floor. This allows dynamic adjustment of dormitory structure.
- Daily Attendance Recording: An intuitive interface for marking daily student attendance. The system automatically displays the current date. For each student, administrators can select one of three statuses: 'Present', 'Absent without reason', or 'Absent with application'. Attendance data is saved with the date for historical tracking.
- Attendance History & Statistics Dashboard: Access to a complete history of attendance records, presented per day, similar to 'Hemis kundalik.com'. The dashboard provides detailed daily summaries, floor-specific statistics (number of present, absent without reason, and absent with application), and monthly attendance trends, all visualized with graphs and tables.
- AI-Powered Room & Floor Assignment Tool: An AI tool that suggests optimal room and floor assignments for new students. It uses reasoning to consider criteria such as gender-specific floor rules, existing occupancy levels, and available capacity to assist administrators in making balanced and efficient dormitory distribution decisions.
- Data Filtering, Search & Export: Powerful tools for efficient data management. This includes filtering student and attendance data by various parameters (e.g., floor, date), a robust search function for quick lookups, and the ability to export reports in Excel format for external use or record-keeping.
- Admin Profile Management: Each administrator has a personal profile section to manage their account. This includes updating personal information, changing passwords, and logging out securely. Super Admins also receive notifications when new admins are added.

## Style Guidelines:

- The primary color is a deep, professional blue (#1A66B3) which conveys trustworthiness and clarity for an administrative system.
- The background will utilize a very light, almost white, cool grey (#F0F2F4) to ensure content stands out and the interface remains clean and airy, supporting readability.
- An accent color of vibrant purple-indigo (#3D22C3) will be used for interactive elements and key highlights, providing a distinct but harmonious contrast with the primary blue.
- The application will offer both light and dark modes, adapting the chosen color palette for optimal visibility and user comfort across different environments.
- The typeface 'Inter' (sans-serif) will be used consistently for all text, providing a modern, objective, and highly legible experience suitable for data-intensive administrative panels.
- Use clean, contemporary line icons or solid filled icons to maintain a professional and uncluttered aesthetic, easily recognizable and complementing the app's functional nature.
- The layout will be fully responsive, ensuring optimal display and usability across various devices (mobile phones, tablets, and desktops). Dormitory floors will be presented in individual, distinct cards for easy management, and statistics will be visualized through engaging, clear graphical charts.
- Subtle, functional animations will be incorporated for state changes (e.g., loading data, form submissions, attendance marking), providing smooth transitions and enhancing user feedback without being distracting.
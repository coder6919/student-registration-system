Student Registration System
A fully responsive, single-page web application for managing student records. This system allows for the creation, reading, updating, and deletion (CRUD) of student entries, with all data saved directly in the browser's local storage.
Github-Link[https://github.com/coder6919/student-registration-system]
 Features
This project implements all the core requirements of a modern data management system:

Add New Students: A clean, intuitive form to register new students with their details.

View All Records: All registered students are displayed in a clear, responsive table.

Edit Existing Records: Easily update a student's information by clicking the "Edit" button, which populates the form with their current data.

Delete Records: Remove student records with a single click (includes a confirmation prompt).

Persistent Data: Student data is saved in localStorage, meaning records are not lost even after closing the browser or refreshing the page.

Comprehensive Form Validation:

Ensures no empty fields can be submitted.

Student Name: Accepts only characters and spaces.

Student ID: Accepts only numbers and must be unique.

Email: Validates for a correct email format.

Contact Number: Accepts only numbers and must be at least 10 digits long.

Fully Responsive Design: The layout seamlessly adapts to all major screen sizes:

Mobile (≤ 640px)

Tablet (641px–1024px)

Desktop (≥ 1025px)

Dynamic Scrollbar: A custom-styled vertical scrollbar appears dynamically on the student list table when the content overflows.

 Extra Feature: Profile Picture Uploads
To enhance the user experience and add a personal touch, this project includes an additional feature:

Image Upload: Users can upload a profile picture for each student via the registration form.

Image Preview & Storage: The selected image is processed using the FileReader API in JavaScript, converted into a Base64 string, and saved in localStorage along with the other student details.

Display in Table: The uploaded picture is displayed as a thumbnail in the student records table, making the list more visually engaging.

 Technologies Used
HTML5: Structured with semantic tags for better accessibility and organization.

CSS3: Custom styles and a modern, custom-designed scrollbar.

Tailwind CSS: A utility-first CSS framework for rapid, responsive UI development.

JavaScript: For all dynamic functionality, including DOM manipulation, event handling, form validation, and localStorage management.

The output link given in the below :

https://anirbankarmakar2006-sys.github.io/Student-Registraion-form/

# 🎓 Student Admission Portal

A comprehensive, responsive front-end web application for online student registration and admission management. Built entirely with HTML5, CSS3, and Vanilla JavaScript, this project simulates a real-world admission process without requiring a backend by utilizing the browser's `localStorage` for data persistence.

## 🚀 Features

*   **User Authentication:** Secure registration and login system with simulated local storage database.
*   **Security Measures:** Dynamic Captcha generation and validation on login and registration pages.
*   **Password Management:** Real-time password strength checker and visibility toggle.
*   **Comprehensive Application Form:** Multi-section form covering personal, contact, identity, address, academic, and admission details.
*   **Dynamic Progress Tracking:** Real-time progress bar that updates automatically as form fields are completed.
*   **Auto-Save Functionality:** Application drafts are automatically saved to local storage, preventing data loss if the browser is closed or refreshed.
*   **Mock OTP Verification:** Simulates Email and Mobile OTP sending and verification processes (required for form submission).
*   **Document Uploads:** UI for uploading photographs, signatures, and academic marksheet files.
*   **Responsive Design:** Fully responsive layout optimized for desktops, tablets, and mobile devices, utilizing custom CSS flexbox and grid.
*   **Success & Print Support:** Generates a detailed application summary page with native browser print and PDF download capabilities.

## 🛠️ Technologies Used

*   **HTML5:** Semantic structuring of the web pages.
*   **CSS3:** Custom styling, Google Fonts (Poppins), animations, and responsive media queries (No external CSS frameworks like Bootstrap).
*   **Vanilla JavaScript (ES6+):** DOM manipulation, form validation, OTP/Captcha simulation, and local storage management.

## 📂 Project Structure

```text
├── index.html        # Registration page (Entry point)
├── login.html        # Login portal
├── application.html  # Main multi-step admission application form
├── success.html      # Application submission confirmation and summary
├── style.css         # Global stylesheet for all pages
├── script.js         # Core JavaScript logic and local storage handling
└── assets/           # Directory for images, logos, and favicons (e.g., logo.png)
```

## ⚙️ Setup and Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/student-admission-portal.git
    ```
2.  **Navigate to the project folder:**
    ```bash
    cd student-admission-portal
    ```
3.  **Run the application:**
    Since this is a front-end only project, you can simply open `index.html` in any modern web browser to start the application. No local server, database, or backend configuration is required.

## 📖 Usage Flow

1.  **Register:** Start at `index.html` to create a new student account.
2.  **Login:** Use your newly created credentials to log into the portal via `login.html`.
3.  **Apply:** Fill out the extensive application form on `application.html`. The form will auto-save your progress.
4.  **Verify:** Generate and enter the mock OTPs for both email and mobile to unlock the submit button.
5.  **Submit:** Submit the application to view the final confirmation on `success.html`, where you can print or save the application summary as a PDF.

## 👨‍💻 Author

**Anirban Karmakar**  
*BCA, Maulana Abul Kalam Azad University of Technology (MAKAUT)*

---
*Developed as a front-end web development project showcasing HTML, CSS, and Vanilla JS capabilities.*

# 🚀 Web Development Exploration Portfolio

This repository contains a collection of small web projects and files created to explore and demonstrate fundamental concepts in **HTML, CSS, JavaScript, and Bootstrap**.

---

## 📂 Project Structure Overview

| File Name | Description | Key Technologies Demonstrated |
| :--- | :--- | :--- |
| `index.html` | The main homepage demonstrating core HTML elements and custom CSS integration. | HTML, Custom CSS |
| `index.css` | **Core CSS file** defining global styles (using CSS variables), typography, layout, and responsive design using media queries. | Custom CSS, Flexbox, Grid Layout, Responsive Design |
| `animation.html` | A standalone HTML file showcasing a **simple image animation** that moves across the screen in a wave pattern. | HTML, CSS, JavaScript (`requestAnimationFrame`) |
| `carousel.html` | A fully responsive webpage utilizing **Bootstrap 5** for a navigation bar, image carousel, and a card layout for destinations. | HTML, Bootstrap 5 |
| `modernjs.html` | HTML structure for demonstrating **Modern JavaScript (ES6+)** features. | HTML, Custom CSS, JavaScript (Implied) |

---

## ✨ Key Features Demonstrated

### 1. Custom CSS & Fundamentals (`index.html`, `index.css`)

* **CSS Variables:** Usage of `:root` variables like `--primary-color: #bed1c2` and `--secondary-color: #2e9acc` for theme management.
* **Box Model:** Styling of reusable `.card` components with padding, margin, `border-radius: 8px`, and `box-shadow`.
* **Layouts:**
    * **Flexbox:** Used in the `.container` class with `display: flex`, `justify-content: space-between`, and `gap: 10px`.
    * **CSS Grid:** Used in the `.grid-layout` class (defined as `.grid_layout` in CSS) with `display: grid` and `grid-template-columns: repeat(3, 1fr)`.
* **Pseudo-Classes:** Examples of `:hover` (for links and buttons) and `:focus` (for input fields).
* **Responsiveness:** A media query is included to increase the `body` font size to `1.2rem` for screens with a minimum width of `768px`.

### 2. Bootstrap 5 Framework (`carousel.html`)

This file demonstrates practical use of the Bootstrap 5 library components:

* **Navigation Bar (`.navbar`):** A responsive, dark-themed navbar with a toggler for mobile devices.
* **Carousel (`.carousel`):** Implementation of an interactive image slider (`#travelCarousel`) with indicators, slides (`carousel-item`), and controls.
* **Layout:** Uses the Bootstrap grid system (`.row`, `.col-md-4`) to display three "Popular Destinations" cards.

### 3. JavaScript Animation (`animation.html`)

This script creates an engaging animation using core browser features:

* **Continuous Animation:** Achieved using the `requestAnimationFrame(moveImage)` loop for smooth, browser-optimized movement.
* **Sine Wave Movement:** The vertical position of the image is calculated using a sine function (`Math.sin(angle) * amplitude`) to create a smooth, wave-like path.
* **Movement Logic:** The image moves horizontally by incrementing the `position` variable by `speed` in each frame and resets when it exceeds the window width.

---

## 💡 How to Run the Projects

1.  **Clone the Repository:**
    ```bash
    git clone [Your Repository URL]
    ```
2.  **Navigate to the Directory:**
    ```bash
    cd [repository-name]
    ```
3.  **Open in Browser:** Open any of the `.html` files (`index.html`, `animation.html`, or `carousel.html`) directly in your web browser to view the results.

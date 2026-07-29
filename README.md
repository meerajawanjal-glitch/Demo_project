# 👡 Sandal Store - Premium Footwear

Welcome to the **Sandal Store**, a premium, family-first footwear retail web application. This repository contains a fully responsive modern storefront featuring elegant men's, women's, and kids' sandals.

Explore the rich features, interactive elements, and details of this project through our collapsible documentation sections below!

---

## ⚡ Quick Links & Navigation

- [🌟 Features Summary](#-features-summary)
- [📂 Repository Architecture](#-repository-architecture)
- [🖥️ Technical Stack](#-technical-stack)
- [🚀 Launching the App](#-launching-the-app)
- [🤖 Terminal Interactive Companion](#-terminal-interactive-companion)

---

## 🌟 Features Summary

<details>
<summary><b>🔍 1. Interactive Real-Time Catalog Search</b> (Click to Expand)</summary>
<blockquote>
The catalog features a real-time, instant search functionality across the entire product suite. Users can search by names, categories, styles, or descriptions, with products filtered as they type.
</blockquote>
</details>

<details>
<summary><b>🛒 2. Dynamic Cart Management & Order Summary</b> (Click to Expand)</summary>
<blockquote>
An fully responsive shopping bag where users can dynamically:
<ul>
  <li>Add products from the catalog.</li>
  <li>Increase or decrease item quantities in real time.</li>
  <li>View automatically updated order summaries (subtotal, shipping, discount codes, and final totals).</li>
  <li>Enjoy a 10% discount on orders over $120.00!</li>
</ul>
</blockquote>
</details>

<details>
<summary><b>❤️ 3. Personalized Wishlist Integration</b> (Click to Expand)</summary>
<blockquote>
Save favorite items to a personalized wishlist. The "♡ Wishlist" button toggles in real time, persisting state and allowing easy decision-making before purchasing.
</blockquote>
</details>

<details>
<summary><b>📱 4. Fully Responsive Design & Interactive Mobile Layouts</b> (Click to Expand)</summary>
<blockquote>
Optimized with highly modern CSS, the site gracefully scales from ultra-wide displays down to small mobile phones. Features custom media queries, a toggleable mobile hamburger menu, collapsible grid containers, and smooth animation transitions.
</blockquote>
</details>

<details>
<summary><b>📞 5. Functional Contact Form with Toast Alerts</b> (Click to Expand)</summary>
<blockquote>
Includes a fully styled and interactive contact form. Submitting the form triggers non-blocking dynamic Toast alerts, keeping users informed of actions in an elegant, modern fashion.
</blockquote>
</details>

---

## 📂 Repository Architecture

<details>
<summary><b>🌳 See Full Directory Structure & File Explanations</b> (Click to Expand)</summary>

```
.
├── index.html              # Main HTML5 entry point containing all views and structures
├── style.css               # Modern, CSS-variables-based responsive design sheets
├── script.js              # Pure Vanilla JS application logic, state management, and event handling
├── t1.py                   # Command-line utility script for summing up daily sales totals
├── interactive_readme.py   # NEW: Interactive CLI companion to explore catalog, sizes, and calculate sales
└── README.md               # NEW: This interactive documentation file
```

### Detailed File Roles:
*   **`index.html`**: Houses the skeleton of the site. Implements a SPA-like single page layout where section containers toggle using `active` classes.
*   **`style.css`**: Provides fluid grid structures, beautiful custom color variables, smooth page transitions, and comprehensive responsive support.
*   **`script.js`**: Holds product JSON array, cart maps, wishlist sets, search query filters, SPA router, and page scroll listeners.
*   **`t1.py`**: Original lightweight command line loop to help administrative store personnel calculate total daily sales.
*   **`interactive_readme.py`**: A CLI application that extends the project's documentation to your terminal.

</details>

---

## 🖥️ Technical Stack

<details>
<summary><b>🛠️ Languages, Frameworks, and Utilities</b> (Click to Expand)</summary>

*   **Frontend**:
    *   HTML5 (Semantic and highly structured)
    *   CSS3 (Variables, Flexbox, CSS Grid, Transitions, Keyframes)
    *   JavaScript (ES6, DOM manipulation, Array methods, Event delegation)
*   **Backend & CLI Tools**:
    *   Python 3 (Interactive terminal consoles, user prompt loops, math helpers)
*   **Typography & Resources**:
    *   Inter Google Font families
    *   High-quality photography curated from Unsplash

</details>

---

## 🚀 Launching the App

<details>
<summary><b>🌐 How to Run the Web App</b> (Click to Expand)</summary>

To start the Sandal Store application locally, simply follow these easy steps:

1.  **Clone the Repository**:
    ```bash
    git clone https://github.com/<your-username>/sandal-store.git
    cd sandal-store
    ```

2.  **Open in Browser**:
    *   Double-click the `index.html` file in your system's file explorer.
    *   Or serve it using any simple local server, such as python's HTTP server:
        ```bash
        python3 -m http.server 8000
        ```
    *   Visit `http://localhost:8000` in your web browser.

</details>

---

## 🤖 Terminal Interactive Companion

We have added a Python terminal application called `interactive_readme.py` which extends the experience of our documentation into an interactive CLI!

### Features of the Interactive CLI:
*   📚 **Interactive Product Catalog**: Browse products in Men's, Women's, and Kids' categories right from your command line.
*   📐 **Footwear Sizing Advisor**: Get personalized recommendations based on US, UK, and Euro shoe size systems.
*   🛒 **Cart Simulator**: Simulate picking products and calculating estimated subtotals, discounts, and total cost!
*   📊 **Sales Totals Calculator**: Run a direct calculation helper for administrative operations.

To run the interactive companion:
```bash
python3 interactive_readme.py
```

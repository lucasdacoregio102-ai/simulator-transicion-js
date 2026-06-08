# FinTech & Web3 Basal Transaction Simulator

This project is an interactive financial transaction simulator built to apply practical concepts of programming logic, asynchronous functions, and user interface manipulation using the DOM (Document Object Model).

The system replicates the core dynamics of network fee calculations (gas) and balance validation commonly found in cryptoasset ecosystems and financial applications.

## Features
* **State Management:** Dynamic, real-time tracking and updating of the user's balance.
* **Fee Calculation:** Automated application of a flat 5% network fee on the gross transaction value.
* **Security Validation:** Built-in checks to block transactions with invalid amounts (negative values/empty inputs) or values exceeding the available balance.
* **Integrated Visual Feedback:** Instant user alerts rendering success receipts (green) or insufficient balance warnings (red).

## Technologies Used
 **HTML5:** Interface structure and card components.
 **CSS3:** Responsive styling and visual feedback states.
 **JavaScript (ES6+):** Business logic, DOM manipulation, and event listening.

## Insights & Debugging
During development, the project went through a crucial integration phase between backend logic and the frontend interface. Resolving script synchronization issues and handling runtime bugs was achieved using the Browser Developer Console (F12) and testing via the *Live Server* extension to ensure complete reactivity of the screen components.

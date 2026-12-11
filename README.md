# BMI Calculator

**Name:** Assem Ozharova  
**Group:** SE-2508

## Project Description

This is a BMI calculator made with Node.js and Express. The user enters weight in kilograms and height in meters. The server checks the values, calculates BMI, and displays the result and category.

## Project Steps

### 1. Environment Setup

I checked that Node.js, npm, and Git were installed.

![Node.js, npm, and Git versions](screenshots/01-environment-setup.png)

### 2. Project Initialization

I created the Node.js project with npm init -y and installed Express with npm install express.

![Project initialization and Express installation](screenshots/02-project-initialization.png)

### 3. Express Server and Middleware

I created an Express server on port 3000. The urlencoded middleware reads form data and makes it available in req.body.

![Express server and request parsing middleware](screenshots/03-express-server-and-middleware.png)

### 4. Routes and Input Validation

The GET / route displays the form. The POST /calculate-bmi route receives the form data. The server checks that weight and height are present, finite numbers, and greater than zero.

![GET and POST routes with input validation](screenshots/04-routes-and-validation.png)

### 5. BMI Calculation and Categories

The server calculates BMI with the formula weight / (height * height). It then assigns a category and a color to the result.

![BMI formula and category conditions](screenshots/05-bmi-calculation-and-categories.png)

### 6. HTML Form

I created a form with fields for weight and height and a button to submit the values.

![HTML form code](screenshots/06-html-form.png)

### 7. CSS Styling

I added simple CSS for the page, card, input fields, and button.

![CSS styling code](screenshots/06-css-styling.png)

### 8. User Interface

I opened the calculator in the browser and viewed the form.

![BMI calculator form in the browser](screenshots/07-calculator-form.png)

### 9. Result

After the user submits the form, the page displays the BMI value and its category in the same card.

![BMI result displayed in the browser](screenshots/08-bmi-result.png)

## Summary

I built and ran a BMI calculator with Node.js and Express. This project helped me understand how a form sends data to a server, how Express reads and checks it, and how the server returns a result to the page.

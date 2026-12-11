const express = require("express"); // подключает библиотеку express
const app = express(); // создаем приложение express
app.use(express.urlencoded({ extended: true })); // обрботчик данных HTML формы
app.get("/", function(req, res) { // обработчик GET запроса
  res.sendFile(__dirname + "/public/index.html"); // __dirname — специальная переменная Node.js, в которой записан путь к папке. у меня это папка проекта "bmi-calculator"
});
app.use(express.static(__dirname + "/public"));

app.post("/calculate-bmi", function(req, res) { // обработчик POST запроса
  const weight = Number(req.body.weight); // преобразование в числа потомучто на сервер форма передается как строка
  const height = Number(req.body.height);
  if (
    req.body.weight === "" || req.body.height === "" //проверка что число не пустое
  ) {return res.send("Please enter both weight and height.");}
  if (
    !Number.isFinite(weight) || !Number.isFinite(height) || //провяет что число конечное
    weight <= 0 || height <= 0
  ) {return res.send("Both must be finite numbers greater than 0.");}
  const bmi = weight / (height * height); // формула расчета BMI
  let category;
  let color;
  if (bmi < 18.5) {
    category = "Underweight";
    color = "blue";
  } else if (bmi < 24.9) {
    category = "Normal weight";
    color = "green";
  } else if (bmi < 29.9) {
    category = "Overweight";
    color = "yellow";
  } else if (bmi >= 29.9){
    category = "Obese";
    color = "red";
  } 
  res.send(`
    <html>
      <head>
        <title>BMI Calculator</title>
        <link rel="stylesheet" href="/styles.css">
      </head>
      <body>
      <main>
        <h1>BMI Calculator</h1>

        <form method="POST" action="/calculate-bmi">
          <label for="weight">Weight (kg)</label>
          <input id="weight" name="weight" type="number"
                 min="0.1" step="any" value="${weight}" required>

          <label for="height">Height (m)</label>
          <input id="height" name="height" type="number"
                 min="0.1" step="any" value="${height}" required>

          <button type="submit">Calculate BMI</button>
        </form>

        <section id="result" aria-live="polite">
          <p>Your BMI is: <strong>${bmi.toFixed(1)}</strong></p>
          <p>Category:
            <strong style="color: ${color};">${category}</strong>
          </p>
        </section>
      </main>
      </body>
    </html>
  `);
})


app.listen(3000, function() {
  console.log("Server is running on port 3000"); // запуск сервера на порту 3000 и проверка в терминале
});

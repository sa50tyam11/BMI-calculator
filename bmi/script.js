document.getElementById("calcBtn").addEventListener("click", () => {
  const height = parseFloat(document.getElementById("height").value);
  const weight = parseFloat(document.getElementById("weight").value);
  const result = document.getElementById("result");
  const message = document.getElementById("message");

  if (!height || !weight || height <= 0 || weight <= 0) {
    result.textContent = "⚠️ Invalid Input!";
    message.textContent = "Please enter valid height and weight.";
    return;
  }

  const bmi = (weight / ((height / 100) ** 2)).toFixed(1);
  result.textContent = `Your BMI: ${bmi}`;

  if (bmi < 18.5) {
    message.textContent = "🟡 Underweight — eat a bit more!";
  } else if (bmi >= 18.5 && bmi < 24.9) {
    message.textContent = "🟢 Normal — perfect balance!";
  } else if (bmi >= 25 && bmi < 29.9) {
    message.textContent = "🟠 Overweight — time to hit the gym!";
  } else {
    message.textContent = "🔴 Obese — you got this, start working out!";
  }
});

// Temperature conversion functions
function celsiusToFahrenheit(celsius) {
  return (celsius * 9) / 5 + 32;
}

function celsiusToKelvin(celsius) {
  return celsius + 273.15;
}

function fahrenheitToCelsius(fahrenheit) {
  return ((fahrenheit - 32) * 5) / 9;
}

function fahrenheitToKelvin(fahrenheit) {
  return celsiusToKelvin(fahrenheitToCelsius(fahrenheit));
}

function kelvinToCelsius(kelvin) {
  return kelvin - 273.15;
}

function kelvinToFahrenheit(kelvin) {
  return celsiusToFahrenheit(kelvinToCelsius(kelvin));
}

// Validation functions
function isValidTemperature(value, unit) {
  if (isNaN(value) || value === "") {
    return { valid: false, message: "Please enter a valid number." };
  }

  // Check for absolute zero limits
  if (unit === "celsius" && value < -273.15) {
    return {
      valid: false,
      message: "Temperature cannot be below absolute zero (-273.15°C).",
    };
  }

  if (unit === "fahrenheit" && value < -459.67) {
    return {
      valid: false,
      message: "Temperature cannot be below absolute zero (-459.67°F).",
    };
  }

  if (unit === "kelvin" && value < 0) {
    return { valid: false, message: "Kelvin temperature cannot be negative." };
  }

  return { valid: true, message: "" };
}

// Format temperature display
function formatTemperature(temp, decimals = 2) {
  if (temp % 1 === 0) {
    return temp.toString();
  }
  return temp.toFixed(decimals);
}

// Main conversion function
function convertTemperature() {
  const input = document.getElementById("temperature-input");
  const errorMessage = document.getElementById("error-message");
  const resultSection = document.getElementById("result-section");
  const convertBtn = document.getElementById("convert-btn");

  // Clear previous error messages
  errorMessage.textContent = "";

  // Get input values
  const inputValue = parseFloat(input.value);
  const fromUnit = document.querySelector(
    'input[name="from-unit"]:checked'
  ).value;

  // Validate input
  const validation = isValidTemperature(inputValue, fromUnit);

  if (!validation.valid) {
    errorMessage.textContent = validation.message;
    resultSection.classList.remove("show");
    return;
  }

  // Disable button temporarily to show processing
  convertBtn.disabled = true;

  let celsius, fahrenheit, kelvin;

  // Convert from input unit to all three units
  switch (fromUnit) {
    case "celsius":
      celsius = inputValue;
      fahrenheit = celsiusToFahrenheit(celsius);
      kelvin = celsiusToKelvin(celsius);
      break;
    case "fahrenheit":
      fahrenheit = inputValue;
      celsius = fahrenheitToCelsius(fahrenheit);
      kelvin = fahrenheitToKelvin(fahrenheit);
      break;
    case "kelvin":
      kelvin = inputValue;
      celsius = kelvinToCelsius(kelvin);
      fahrenheit = kelvinToFahrenheit(kelvin);
      break;
  }

  // Update result displays
  const celsiusResult = document.getElementById("celsius-result");
  const fahrenheitResult = document.getElementById("fahrenheit-result");
  const kelvinResult = document.getElementById("kelvin-result");

  // Remove previous highlights
  celsiusResult.classList.remove("highlight");
  fahrenheitResult.classList.remove("highlight");
  kelvinResult.classList.remove("highlight");

  // Update values
  celsiusResult.querySelector(
    ".temperature-value"
  ).textContent = `${formatTemperature(celsius)}°C`;
  fahrenheitResult.querySelector(
    ".temperature-value"
  ).textContent = `${formatTemperature(fahrenheit)}°F`;
  kelvinResult.querySelector(
    ".temperature-value"
  ).textContent = `${formatTemperature(kelvin)}K`;

  // Highlight the input unit
  switch (fromUnit) {
    case "celsius":
      celsiusResult.classList.add("highlight");
      break;
    case "fahrenheit":
      fahrenheitResult.classList.add("highlight");
      break;
    case "kelvin":
      kelvinResult.classList.add("highlight");
      break;
  }

  // Show results with animation
  setTimeout(() => {
    resultSection.classList.add("show");
    convertBtn.disabled = false;
  }, 300);
}

// Event listeners
document.addEventListener("DOMContentLoaded", function () {
  const convertBtn = document.getElementById("convert-btn");
  const temperatureInput = document.getElementById("temperature-input");

  // Convert button click event
  convertBtn.addEventListener("click", convertTemperature);

  // Enter key press event
  temperatureInput.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
      convertTemperature();
    }
  });

  // Clear error message when user starts typing
  temperatureInput.addEventListener("input", function () {
    const errorMessage = document.getElementById("error-message");
    errorMessage.textContent = "";
  });

  // Real-time conversion (optional - converts as user types)
  let debounceTimer;
  temperatureInput.addEventListener("input", function () {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      if (this.value.trim() !== "") {
        convertTemperature();
      }
    }, 500); // Wait 500ms after user stops typing
  });

  // Clear results when radio button changes
  const radioButtons = document.querySelectorAll('input[name="from-unit"]');
  radioButtons.forEach((radio) => {
    radio.addEventListener("change", function () {
      const resultSection = document.getElementById("result-section");
      if (temperatureInput.value.trim() !== "") {
        convertTemperature();
      } else {
        resultSection.classList.remove("show");
      }
    });
  });
});

// Add some interactive feedback
document.addEventListener("DOMContentLoaded", function () {
  // Add subtle animations to form elements
  const inputs = document.querySelectorAll("input, button");

  inputs.forEach((input) => {
    input.addEventListener("focus", function () {
      this.style.transform = "scale(1.02)";
    });

    input.addEventListener("blur", function () {
      this.style.transform = "scale(1)";
    });
  });

  // Add loading state to convert button
  const convertBtn = document.getElementById("convert-btn");
  const originalText = convertBtn.textContent;

  convertBtn.addEventListener("click", function () {
    this.textContent = "Converting...";
    setTimeout(() => {
      this.textContent = originalText;
    }, 300);
  });
});

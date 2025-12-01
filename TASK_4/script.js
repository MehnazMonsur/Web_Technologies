
document.getElementById("addParticipant").addEventListener("click", function() {
  const name = document.getElementById("name").value.trim();
  const age = document.getElementById("age").value.trim();

  if (!name || !age) {
    alert("Please fill out both name and age.");
    return;
  }

  const tableBody = document.querySelector("#participantsTable tbody");
  const row = document.createElement("tr");
  row.innerHTML = `<td>${name}</td><td>${age}</td>`;
  tableBody.appendChild(row);

  document.getElementById("name").value = "";
  document.getElementById("age").value = "";
});

document.getElementById("donationForm").addEventListener("submit", function(event) {
  event.preventDefault();

  if (!validateForm()) return;

  const firstName = document.getElementById("first_name").value.trim();
  const lastName = document.getElementById("last_name").value.trim();
  const email = document.getElementById("email").value.trim();
  const donationSelected = document.querySelector('input[name="amount"]:checked').value;
  const otherAmount = document.getElementById("other_amount").value.trim();

  let donationAmount = donationSelected === "Other" ? otherAmount : donationSelected;

  const isRecurring = document.querySelector('input[name="recurring"]').checked;
  const monthlyAmount = parseFloat(document.querySelector('input[name="monthly_amount"]').value) || 0;
  const months = parseInt(document.querySelector('input[name="months"]').value) || 0;
  const total = isRecurring ? monthlyAmount * months : donationAmount;

  const tableBody = document.querySelector("#donationTable tbody");
  const row = document.createElement("tr");
  row.innerHTML = `
    <td>${firstName} ${lastName}</td>
    <td>${email}</td>
    <td>$${donationAmount}</td>
    <td>${isRecurring ? "Yes" : "No"}</td>
    <td>$${total}</td>
  `;
  tableBody.appendChild(row);

  alert("Donation submitted successfully!");
  this.reset();
});

function validateForm() {
  const firstName = document.getElementById("first_name").value.trim();
  const lastName = document.getElementById("last_name").value.trim();
  const email = document.getElementById("email").value.trim();
  const donationAmount = document.querySelector('input[name="amount"]:checked');

  if (!firstName || !lastName || !email || !donationAmount) {
    alert("Please fill in all required fields.");
    return false;
  }

  if (!validateEmail(email)) {
    alert("Please enter a valid email address.");
    return false;
  }

  return validatePassword();
}

function validateEmail(email) {
  const regex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
  return regex.test(email);
}

document.querySelectorAll('input[name="amount"]').forEach(radio => {
  radio.addEventListener("change", function() {
    const otherField = document.getElementById("other_amount");
    otherField.classList.toggle("hidden", this.value !== "Other");
  });
});

document.querySelector('input[name="recurring"]').addEventListener("change", function() {
  document.querySelector(".recurring-fields").classList.toggle("hidden", !this.checked);
});

window.onload = function() {
  document.querySelector('select[name="state"]').value = "Dhaka";
  document.querySelector('select[name="country"]').value = "Bangladesh";
};

function validatePassword() {
  const pass = document.getElementById("password").value;
  const confirm = document.getElementById("confirm_password").value;
  if (pass && pass !== confirm) {
    alert("Passwords do not match.");
    return false;
  }
  return true;
}

document.querySelector('button[type="reset"]').addEventListener("click", function(event) {
  if (!confirm("Are you sure you want to reset the form?")) {
    event.preventDefault();
  }
});

document.querySelectorAll('input[name="donation_radio"]').forEach(radio => {
  radio.addEventListener("change", function() {
    const ackField = document.getElementById("ack_name");
    ackField.placeholder = this.id === "to_honor" ? "Name to honor" : "Name in memory of";
  });
});

document.getElementById("comments").addEventListener("input", function() {
  if (this.value.length >= 200) {
    alert("Character limit reached!");
  }
});

document.querySelector('input[name="monthly_amount"]').addEventListener("input", calculateTotal);
document.querySelector('input[name="months"]').addEventListener("input", calculateTotal);

function calculateTotal() {
  const amount = parseFloat(document.querySelector('input[name="monthly_amount"]').value) || 0;
  const months = parseInt(document.querySelector('input[name="months"]').value) || 0;
  const total = amount * months;

  let totalElement = document.getElementById("totalDisplay");
  if (!totalElement) {
    totalElement = document.createElement("p");
    totalElement.id = "totalDisplay";
    document.querySelector(".recurring-fields").appendChild(totalElement);
  }
  totalElement.textContent = `Total donation for ${months} months: $${total}`;
}

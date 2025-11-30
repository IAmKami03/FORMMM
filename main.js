// Grab the form and input elements
// Description: This script handles form validation and submission for a contact form.\
let form = document.querySelector(".contactForm");
let firstName = document.querySelector(".firstName");
let lastName = document.querySelector(".lastName");
let emailInput = document.querySelector(".emailAddress");
let queryInput = document.querySelectorAll(".query");
let messageInput = document.querySelector(".messageContent ");
let consentInput = document.querySelector(".consent ");
let submitButton = document.querySelector(".button");

// Grab all the error message elements
let errFirstName = document.querySelector(".error-fn");
let errLastName = document.querySelector(".error-ln");
let errEmail = document.querySelector(".error-em");
let errQueryType = document.querySelector(".error-qt");
let errMessage = document.querySelector(".error-msg");
let errConsent = document.querySelector(".error-checkbox");

// Grab the success message element/Toaster
let successToaster = document.querySelector(".success");

//a function to show/hide(toggle) the succes toaster

let toggleToast = (show) => {
  if (show) {
    successToaster.classList.remove("hidden");
    setTimeout(() => {
      successToaster.classList.add("hidden");
    }, 3000); //hide after 3 secs
  } else {
    successToaster.classList.add("hidden");
  }
};

// function to validate the form tnputs to show/hide error messages
let showError = (errMsg, see, inputBorder) => {
  if (see) {
    errMsg.classList.remove("hidden");
    inputBorder.style.borderColor = "var(--Red)"; // Change the border color to red
  } else {
    errMsg.classList.add("hidden");
    inputBorder.style.borderColor = ""; // remain the same as before
  }
};

queryInput.forEach((eachRadio) => {
  eachRadio.addEventListener("change", () => {
    queryInput.forEach((eachDiv) => {
      let wrappee = eachDiv.parentElement;

      if (eachDiv.checked) {
        wrappee.style.backgroundColor = "var(--Green200)";
      } else {
        wrappee.style.backgroundColor = "";
      }
    });
    // hide the error message when a radio button is selected
    errQueryType.classList.add("hidden");
  });
});

//  FORM EVENT
form.addEventListener("submit", (event) => {
  event.preventDefault(); // Prevent the form from disappearing or reloading after submission

  let isValid = true;
  // VALIDATORS
  //Validate first name
  if (firstName.value.trim() === "") {
    showError(errFirstName, true, firstName);
    isValid = false;
  } else {
    showError(errFirstName, false, firstName);
  }

  //Validate last name
  if (lastName.value.trim() === "") {
    showError(errLastName, true, lastName);
    isValid = false;
  } else {
    showError(errLastName, false, lastName);
  }

  // Validating Email
  if (emailInput.value.trim() === "") {
    showError(errEmail, true, emailInput);
    isValid = false;
  } else {
    showError(errEmail, false, emailInput);
  }

  // Validating Message
  if (messageInput.value.trim() === "") {
    showError(errMessage, true, messageInput);
    isValid = false;
  } else {
    showError(errMessage, false, messageInput);
  }
  // Validating Consent Checkbox
  if (!consentInput.checked) {
    showError(errConsent, true, consentInput);
    isValid = false;
  } else {
    showError(errConsent, false, consentInput);
  }
  // Validating Radio Buttons
  let checkedRadio = document.querySelector("input.query:checked");
  if (!checkedRadio) {
    errQueryType.classList.remove("hidden");
  }

  // If all validations pass, show the success toaster and reset the form

  if (isValid) {
    let formData = {
      firstName: firstName.value.trim(),
      lastName: lastName.value.trim(),
      emailInput: emailInput.value.trim(),
      queryInput: checkedRadio.value,
      messageInput: messageInput.value.trim(),
      consentInput: consentInput.checked,
    };
    console.log("Form Submitted Successfully", formData);

    toggleToast(true); // Show the success toaster

    form.reset(); // Reset the form

    queryInput.forEach((eachDiv) => {
      let wrappee = eachDiv.parentElement;
      wrappee.style.backgroundColor = ""; // Reset radio button background color to default
    });
  }
});

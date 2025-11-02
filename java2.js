// includes package pricing auto - selection and form validation ///


//package price//

const packagePrices = {
    "Basic": "AED 6,500",
    "Silver": "AED 5,000",
    "Gold": "AED 3,800"
  };
  
  // This function is for the packages page, but we are removing the
// local storage mechanism to avoid conflicts. Leaving the function 
// definition here in case it's used elsewhere

function rememberPackage(pkg) {
    
    // The selection is now based purely on the URL parameter.
    console.log(`Package click detected: ${pkg}`);
}

// BOOKING PAGE  FUNCTION  //

/**
 * Updates the 'Package Price' display area based on the selected package.*/
function showPrice() {
    const selected = document.getElementById("packageSelect")?.value;
    const priceDisplay = document.getElementById("priceView");

    if (priceDisplay) {
        // Use the selected value to look up the price. If no package is selected, show prompt.
        const price = packagePrices[selected];
        priceDisplay.innerHTML = price ? price : "Please select a package.";
    }
}
  
/**
 * Auto-selects the package based on the URL parameter when the page loads.
 * @summary Reads '?package=X' from URL and sets the dropdown value.
 */
document.addEventListener("DOMContentLoaded", () => {
    const selectElement = document.getElementById("packageSelect");
    if (!selectElement) return; // Only run on the booking page


    const urlParams = new URLSearchParams(window.location.search);
    const packageParam = urlParams.get("package"); // E.g., 'Basic' or 'Silver'
  
    // 1. Check if a package was passed in the URL
    if (packageParam) {
        // Attempt to set the dropdown value directly using the parameter.
        // This  matches one of the <option> values exactly (Basic, Silver, Gold).
        selectElement.value = packageParam;
        
        // 2. Immediately update the displayed price for the selected package
        showPrice();
        
        
        if (window.history.replaceState) {
            const cleanUrl = window.location.protocol + "//" + window.location.host + window.location.pathname;
            window.history.replaceState({path:cleanUrl},'',cleanUrl);
        }
    }
    
    //  update price whenever the user manually changes the dropdown
    selectElement.addEventListener("change", showPrice);
    
    // Ensure the initial price is displayed even if no package was pre-selected
    showPrice();
});
  
/**
 * Handles form submission: validates inputs and displays a custom confirmation message.
 */
function validateAndConfirm(e) {
    e.preventDefault();
    const form = document.getElementById("bookingForm");
    const name = document.getElementById("firstName")?.value;
    const pkg = document.getElementById("packageSelect")?.value;
    const msgBox = document.getElementById("messageBox");
  
    // 1. Check for package selection
    if (!pkg) {
      msgBox.className = "error";
      msgBox.innerHTML = "<strong>Error:</strong> Please select a package.";
      msgBox.style.display = "block";
      return false;
    }
    
    // 2. Check HTML5 validity for other required fields
    if (!form.checkValidity()) {
        msgBox.className = 'error';
        msgBox.innerHTML = '<strong>Error:</strong> Please fill in all required fields correctly.';
        msgBox.style.display = 'block';
        return false;
    }
  
    // 3. Display success message
    const price = packagePrices[pkg] || "N/A";
  
    msgBox.className = "success";
    msgBox.innerHTML = `
      <strong>Booking Confirmed!</strong><br>
      Thank you, ${name}.<br>
      You have successfully booked the <strong>${pkg}</strong> Package at <strong>${price}</strong>.<br>
      We will contact you shortly to schedule your first lesson.
    `;
    msgBox.style.display = "block";
  
    return false; // Prevent actual form submission
}

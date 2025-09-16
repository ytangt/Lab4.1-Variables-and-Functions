// Task 1: Flexible String Manipulation with Functions
function formatFullName(firstName, lastName) {
    console.log(`${firstName} ${lastName}`);

    if (!firstName || !lastName) {
        return "Invalid name input";
    }
    const formattedFirst = firstName.charAt(0).toUpperCase() + firstName.slice(1).toLowerCase();
    const formattedLast = lastName.charAt(0).toUpperCase() + firstName.slice(1).toLowerCase();

    return `${formattedLast}, ${formattedFirst}`;
}


// Task 2: Mathematical Operations with Multiple Parameters

function calculateTotalCost(price, quantity, taxRate) {
    if (
        typeof price !== "number" || isNaN(price) ||
        typeof quantity !== "number" || isNaN(quantity) ||
        typeof taxRate !== "number" || isNaN(taxRate)
    ) {
        return "Invalid input.";
    }

    const totalCost = (price * quantity) * (1 + taxRate);
    return totalCost;
}

// Task 3: Functions with Conditional Logic

function checkEligibility(age, isEmployed) {
    if (typeof age !== "number" || age < 0 || typeof isEmployed !== "boolean") {
        return "Invalid input.";
    }

    if (age > 18 && isEmployed) {
        return "Eligible for the program.";
    } else if (age > 18 && !isEmployed) {
        return "Conditionally eligible for the program.";
    } else {
        return "Not eligible for the program.";
    }
}

// Task 4: Refactoring for Reusability

function calculateTotalCost(price, quantity, taxRate, discount) {
    if (
        typeof price !== "number" || !Number.isFinite(price) ||
        typeof quantity !== "number" || !Number.isFinite(quantity) ||
        typeof taxRate !== "number" || !Number.isFinite(taxRate) ||
        typeof discount !== "number" || !Number.isFinite(discount)
    ) {
        return "Invalid input.";
    }
    let subtotal = price * quantity;
    subtotal = subtotal - discount;
    const totalCost = subtotal * (1 + taxRate);
    
    return totalCost;
}
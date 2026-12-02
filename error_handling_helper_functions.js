// TODO: Create a function that validates user input

function validate(num) {
  if (typeof num !== "number" || isNaN(num)) {
    throw new ValidationError("The value entered is not a number.");
  }
  return num + 5;
}

// TODO: Create a function that demonstrates multiple error types

class NameError extends Error {
  constructor(message) {
    super(message);
    this.name = "NameError";
  }
}

class EmailError extends Error {
  constructor(message) {
    super(message);
    this.name = "EmailError";
  }
}

class AgeError extends Error {
  constructor(message) {
    super(message);
    this.name = "AgeError";
  }
}

function errorTypes(name, email, age) {
  try {
    if (typeof name !== "string" || name.trim().length < 3) {
      throw new NameError("Invalid input");
    }
    if (typeof email !== "string" || !email.includes("@")) {
      throw new EmailError("Please enter a valid email");
    }
    if (typeof age !== "number" || Number.isNaN(age)) {
      throw new AgeError("Please enter a number only");
    }
    return `${name} ${email} ${age}`;
  } catch (error) {
    if (error instanceof NameError) {
      console.error(`[NameError] ${error.message}`);
    } else if (error instanceof EmailError) {
      console.error(`[EmailError] ${error.message}`);
    } else if (error instanceof AgeError) {
      console.error(`[AgeError] ${error.message}`);
    } else {
      console.error(`[Error] ${error.message}`);
    }
    return null;
  }
}

// TODO: Create a collection of helper functions for string manipulation

function slugify(str) {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-");
}

function capitalizeWords(str) {
  return str.toLowerCase().replace(/\b\w/g, (char) => char.toUpperCase());
}

function removeWhitespace(str) {
  return str.trim().replace(/\s+/g, " ");
}

// TODO: Create helper functions for array operations
function checkArray(arr) {
  if (!Array.isArray(arr)) {
    throw new Error("Expected an array.");
  }
}

const arrayHelpers = {
  removeDuplicates(arr) {
    checkArray(arr);
    return [...new Set(arr)];
  },

  splitIntoGroups(arr, size) {
    checkArray(arr);
    if (size < 1) {
      throw new Error("Group size must be at least 1.");
    }

    const groups = [];
    for (let i = 0; i < arr.length; i += size) {
      groups.push(arr.slice(i, i + size));
    }
    return groups;
  },

  getAverage(arr) {
    checkArray(arr);
    if (arr.length === 0) {
      throw new Error("Array cannot be empty.");
    }

    let sum = 0;
    for (const num of arr) {
      if (typeof num !== "number" || Number.isNaN(num)) {
        throw new Error("All items must be numbers.");
      }
      sum += num;
    }
    return sum / arr.length;
  },
};

console.log(validate(5));
console.log(errorTypes("Zubayr", "daniels@gmail.com", 23));
console.log(errorTypes("Z", "daniels@gmail.com", 23));
console.log(slugify("Class 2 is better than class 1"));
console.log(capitalizeWords("hello world"));
console.log(removeWhitespace("there    is   too   much    white   space   "));
console.log(arrayHelpers.removeDuplicates([1, 2, 2, 3]));
console.log(arrayHelpers.splitIntoGroups([1, 2, 3, 4, 5], 2));
console.log(arrayHelpers.getAverage([10, 20, 30]));

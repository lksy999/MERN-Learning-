//scopes in javascript


// Scope = Visibility
// Scope determines the accessibility (visibility) of variables.

// JavaScript variables have 3 types of scope:

// Global scope
// Function scope
// Block scope


// 1. GLOBAL SCOPE
// Accessible throughout the script.
const appName = "MERN Learning";

// 2. FUNCTION SCOPE
// Variables declared inside a function are accessible only inside that function.
function showScopes() {
const functionMessage = "Inside function scope";

  console.log(appName);         // Global scope: accessible
  console.log(functionMessage); // Function scope: accessible

  // 3. BLOCK SCOPE
  // let and const declared inside a block are accessible only inside that block.
if (true) {
    const blockMessage = "Inside block scope";

    console.log(appName);         // Outer global scope: accessible
    console.log(functionMessage); // Outer function scope: accessible
    console.log(blockMessage);    // Block scope: accessible
}

  // console.log(blockMessage);
  // ReferenceError: blockMessage is outside its block scope.
}

showScopes();


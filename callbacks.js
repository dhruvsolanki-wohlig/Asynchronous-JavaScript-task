// A callback function is a function that is passed as an argument to another function and is executed later.
// inshort ---  A callback is a function that is given to another function to be called later.

function greet(name, callback) {
    console.log("Hello " + name);

    callback();
}

function sayBye() {
    console.log("Goodbye!");
}

greet("Dhruv", sayBye);


// saybye goes into callback then gets executed 
//  event loop is a loop manager of fucntions such that the fucntions are stored in the stack for and it constantly checks that the call stack is empty or not if it is then end the loop 
// above one is my definiton , correction required mentioned below
// The Event Loop is a mechanism in JavaScript that continuously checks whether the Call Stack is empty. If the stack is empty, it takes callback functions from the Callback Queue and pushes them into the Call Stack for execution.


console.log("Start");

// setTimeout is asynchronous
setTimeout(() => {
    console.log("Inside setTimeout");
}, 2000);

console.log("End");



// Flow:

// "Start" executes
// setTimeout timer goes to Web APIs
// "End" executes
// After 2 sec callback enters Queue
// Event Loop sees stack empty
// Callback moves to stack
// "Hello" prints

//in short  -----    The Event Loop is a mechanism that continuously monitors the Call Stack and executes asynchronous callbacks from the Callback Queue when the stack becomes empty.
function placeOrder() {

    return new Promise((resolve) => {

        setTimeout(() => {
            resolve("Pizza Delivered");
        }, 3000);

    });

}

async function orderPizza() {

    console.log("Ordering pizza");

    const result = await placeOrder();

    console.log(result);

}

orderPizza();

// Complete Flow
// orderPizza() function starts
// "Ordering pizza" gets printed
// await placeOrder() waits for the Promise
// setTimeout() delays for 3 seconds
// resolve() returns "Pizza Delivered"
// Result gets stored in result
// Final message gets printed
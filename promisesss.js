const myPromise = new Promise((resolve, reject) => {

    let success = true;

    if (success) {
        resolve("Promise Resolved");
    }
    else {
        reject("Promise Rejected");
    }
});

myPromise
    .then((message) => {
        console.log(message);
    })
    .catch((error) => {
        console.log(error);
    }); 


    
const foodOrder = new Promise((resolve, reject) => {

    let restaurantOpen = false;

    if (restaurantOpen) {

        resolve("Food Delivered");

    } else {

        reject("Restaurant Closed");

    }

});

foodOrder
    .then((message) => {
        console.log(message);
    })
    .catch((error) => {
        console.log(error);
    });
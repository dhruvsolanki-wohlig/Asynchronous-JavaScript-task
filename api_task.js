async function getPosts() {

    try {

        const response = await fetch('https://jsonplaceholder.typicode.com/photos');

        const data = await response.json();

        console.log(data);

    }
    catch (error) {

        console.log("Error:", error);

    }
}

getPosts();

// async function getSinglePost() {

//     try {

//         const response = await fetch('https://jsonplaceholder.typicode.com/posts/1');

//         const post = await response.json();

//         console.log(post);

//     }
//     catch (error) {

//         console.log(error);

//     }
// }

// getSinglePost();



// async function createPost() {

//     try {

//         const response = await fetch(
//             'https://jsonplaceholder.typicode.com/posts',
//             {
//                 method: 'POST',

//                 headers: {
//                     'Content-Type': 'application/json'
//                 },

//                 body: JSON.stringify({
//                     title: 'JavaScript',
//                     body: 'Async Await Example',
//                     userId: 1
//                 })
//             }
//         );

//         const data = await response.json();

//         console.log(data);

//     }
//     catch (error) {

//         console.log(error);

//     }
// }

// createPost();
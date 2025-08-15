// test_async.js - PLACE IN ROOT DIRECTORY
// This file is for testing your async operations (Tasks 10-13)

const {
    getAllBooksAsync,
    getBookByISBNPromise,
    getBooksByAuthorAsync,
    getBooksByTitleAsync,
} = require("./async_operations");

console.log("🚀 Testing Async Operations for Tasks 10-13");
console.log("Make sure your server is running on http://localhost:5000\n");

// Test Task 10 - Async Callback Function
console.log("=".repeat(50));
console.log("TASK 10: GET ALL BOOKS (ASYNC CALLBACK)");
console.log("=".repeat(50));

getAllBooksAsync((error, data) => {
    if (error) {
        console.log("❌ Error:", error.message);
    } else {
        console.log("✅ Success! Books retrieved:");
        console.log(`📚 Total books: ${Object.keys(data.books).length}`);
        console.log("Sample book:", Object.values(data.books)[0]);
    }
    console.log("\n");
});

// Wait 2 seconds then test other functions
setTimeout(async () => {
    // Test Task 11 - Promises
    console.log("=".repeat(50));
    console.log("TASK 11: SEARCH BY ISBN (PROMISES)");
    console.log("=".repeat(50));

    getBookByISBNPromise("1")
        .then((book) => {
            console.log("✅ Success! Book found:");
            console.log(`📖 Title: ${book.title}`);
            console.log(`👤 Author: ${book.author}`);
            console.log(`⭐ Reviews: ${Object.keys(book.reviews).length}`);
        })
        .catch((error) => {
            console.log("❌ Error:", error.message);
        });

    // Wait a bit more for promises to complete
    setTimeout(async () => {
        // Test Task 12 - Async/Await Author Search
        console.log("\n" + "=".repeat(50));
        console.log("TASK 12: SEARCH BY AUTHOR (ASYNC/AWAIT)");
        console.log("=".repeat(50));

        try {
            const authorBooks = await getBooksByAuthorAsync("Chinua Achebe");
            console.log("✅ Success! Books by author found:");
            console.log(`📚 Number of books: ${authorBooks.length}`);
            authorBooks.forEach((book, index) => {
                console.log(`${index + 1}. ${book.title}`);
            });
        } catch (error) {
            console.log("❌ Error:", error.message);
        }

        // Test Task 13 - Async/Await Title Search
        console.log("\n" + "=".repeat(50));
        console.log("TASK 13: SEARCH BY TITLE (ASYNC/AWAIT)");
        console.log("=".repeat(50));

        try {
            const titleBooks = await getBooksByTitleAsync("Things Fall Apart");
            console.log("✅ Success! Books with title found:");
            console.log(`📚 Number of books: ${titleBooks.length}`);
            titleBooks.forEach((book, index) => {
                console.log(`${index + 1}. ${book.title} by ${book.author}`);
            });
        } catch (error) {
            console.log("❌ Error:", error.message);
        }

        console.log("\n" + "=".repeat(50));
        console.log("🎉 All async operations tests completed!");
        console.log("=".repeat(50));
    }, 2000);
}, 2000);

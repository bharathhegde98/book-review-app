// async_operations.js - FIXED VERSION
const axios = require('axios');

const BASE_URL = 'http://localhost:5000';

// Task 10: Get all books using async callback
function getAllBooksAsync(callback) {
    console.log("📚 Task 10: Getting all books using async callback...");
    
    // Add delay to ensure server is ready
    setTimeout(() => {
        axios.get(`${BASE_URL}/`)
            .then(response => {
                console.log("✅ Task 10 SUCCESS: Retrieved all books");
                console.log(`📊 Total books: ${Object.keys(response.data.books || {}).length}`);
                console.log("📖 Sample book:", Object.values(response.data.books || {})[0]?.title || "No books found");
                callback(null, response.data);
            })
            .catch(error => {
                console.log("❌ Task 10 ERROR:", error.message);
                if (error.code === 'ECONNREFUSED') {
                    console.log("💡 Make sure your server is running on port 5000");
                }
                callback(error, null);
            });
    }, 2000); // Wait 2 seconds for server to be ready
}

// Task 11: Search by ISBN using Promises
function getBookByISBNPromise(isbn) {
    console.log(`📖 Task 11: Searching for ISBN ${isbn} using Promises...`);
    
    return new Promise((resolve, reject) => {
        axios.get(`${BASE_URL}/isbn/${isbn}`)
            .then(response => {
                console.log("✅ Task 11 SUCCESS: Book found by ISBN");
                console.log(`📚 Book: "${response.data.title}" by ${response.data.author}`);
                console.log(`⭐ Reviews: ${Object.keys(response.data.reviews || {}).length}`);
                resolve(response.data);
            })
            .catch(error => {
                console.log("❌ Task 11 ERROR:", error.message);
                if (error.code === 'ECONNREFUSED') {
                    console.log("💡 Make sure your server is running on port 5000");
                }
                reject(error);
            });
    });
}

// Task 12: Search by Author using async/await
async function getBooksByAuthorAsync(author) {
    console.log(`👤 Task 12: Searching for books by "${author}" using async/await...`);
    
    try {
        const response = await axios.get(`${BASE_URL}/author/${encodeURIComponent(author)}`);
        console.log("✅ Task 12 SUCCESS: Books found by author");
        console.log(`📚 Found ${response.data.length} book(s) by ${author}`);
        
        if (response.data.length > 0) {
            response.data.forEach((book, index) => {
                console.log(`   ${index + 1}. "${book.title}"`);
            });
        }
        
        return response.data;
    } catch (error) {
        console.log("❌ Task 12 ERROR:", error.message);
        if (error.code === 'ECONNREFUSED') {
            console.log("💡 Make sure your server is running on port 5000");
        }
        throw error;
    }
}

// Task 13: Search by Title using async/await
async function getBooksByTitleAsync(title) {
    console.log(`📝 Task 13: Searching for books with title "${title}" using async/await...`);
    
    try {
        const response = await axios.get(`${BASE_URL}/title/${encodeURIComponent(title)}`);
        console.log("✅ Task 13 SUCCESS: Books found by title");
        console.log(`📚 Found ${response.data.length} book(s) matching "${title}"`);
        
        if (response.data.length > 0) {
            response.data.forEach((book, index) => {
                console.log(`   ${index + 1}. "${book.title}" by ${book.author}`);
            });
        }
        
        return response.data;
    } catch (error) {
        console.log("❌ Task 13 ERROR:", error.message);
        if (error.code === 'ECONNREFUSED') {
            console.log("💡 Make sure your server is running on port 5000");
        }
        throw error;
    }
}

// Test function to check server connectivity
async function checkServerStatus() {
    try {
        console.log("🔍 Checking server status...");
        const response = await axios.get(`${BASE_URL}/`);
        console.log("✅ Server is running and responsive");
        return true;
    } catch (error) {
        console.log("❌ Server not responding:", error.message);
        console.log("💡 Make sure to run 'npm run dev' in another terminal first");
        return false;
    }
}

// Main test function
async function runAllTests() {
    console.log("🚀 Starting async operations tests for Tasks 10-13");
    console.log("=".repeat(60));
    
    // Check if server is running first
    const serverRunning = await checkServerStatus();
    if (!serverRunning) {
        console.log("\n❌ Cannot run tests - server is not responding");
        console.log("📋 Steps to fix:");
        console.log("   1. Open another terminal");
        console.log("   2. Navigate to your project folder");
        console.log("   3. Run: npm run dev");
        console.log("   4. Wait for 'Server is running on port 5000'");
        console.log("   5. Then run this file again");
        return;
    }
    
    console.log("\n" + "=".repeat(60));
    
    // Task 10 - Async Callback (with proper timing)
    console.log("TASK 10: GET ALL BOOKS (ASYNC CALLBACK)");
    console.log("-"repeat(40));
    
    getAllBooksAsync((error, books) => {
        if (error) {
            console.log('❌ Task 10 failed:', error.message);
        } else {
            console.log('🎉 Task 10 completed successfully!\n');
        }
    });
    
    // Wait for callback to complete, then run promise-based tests
    setTimeout(async () => {
        try {
            console.log("="repeat(60));
            console.log("TASK 11: SEARCH BY ISBN (PROMISES)");
            console.log("-".repeat(40));
            
            // Task 11 - Promises
            await getBookByISBNPromise('1');
            console.log('🎉 Task 11 completed successfully!\n');
            
            console.log("=".repeat(60));
            console.log("TASK 12: SEARCH BY AUTHOR (ASYNC/AWAIT)");
            console.log("-".repeat(40));
            
            // Task 12 - Async/Await Author
            await getBooksByAuthorAsync('Chinua Achebe');
            console.log('🎉 Task 12 completed successfully!\n');
            
            console.log("=".repeat(60));
            console.log("TASK 13: SEARCH BY TITLE (ASYNC/AWAIT)");
            console.log("-".repeat(40));
            
            // Task 13 - Async/Await Title
            await getBooksByTitleAsync('Things Fall Apart');
            console.log('🎉 Task 13 completed successfully!\n');
            
            console.log("=".repeat(60));
            console.log("🎉 ALL ASYNC OPERATIONS COMPLETED SUCCESSFULLY!");
            console.log("📸 Take a screenshot of this output for your submission");
            console.log("=".repeat(60));
            
        } catch (error) {
            console.log("\n❌ Error in promise-based operations:", error.message);
            console.log("💡 Check that your server is still running");
        }
    }, 4000); // Wait 4 seconds for Task 10 to complete
}

// Export functions for potential use in other files
module.exports = {
    getAllBooksAsync,
    getBookByISBNPromise,
    getBooksByAuthorAsync,
    getBooksByTitleAsync,
    runAllTests,
    checkServerStatus
};

// Auto-run tests when this file is executed directly
if (require.main === module) {
    runAllTests();
}
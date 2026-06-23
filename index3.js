// Practice error handling using try-catch with Async/Await


async function fetchUser() {
try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users/1")
    if (!response.ok) {
    throw new Error(`HTTP Error: ${response.status}`);
}

const user = await response.json()

console.log("User data:")
console.log(user)
}
catch (error) {
    console.error("Failed to fetch user:", error.message);
  }
}
fetchUser()
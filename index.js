// Create examples using Promise.all(), Promise.race(), Promise.allSettled(), and Promise.any()


//Promise.all()
function fetchUser() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("User data")
    }, 1000)
  })
}

function fetchPosts() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Posts data")
        }, 2000);
    })
}

Promise.all([
  fetchUser(),
  fetchPosts()
])
.then((results) => {
    console.log("All promises resolved:")
    console.log(results)
})
.catch((error) => {
    console.error("One of the promises failed:", error)
})



//Promise.race()
//Prog 1
let p1 = new Promise(resolve => setTimeout(() => resolve("First"),2000))
let p2 = new Promise(resolve => setTimeout(() => resolve("Second"),1000))
Promise.race([p1, p2])
.then(result => console.log(result))
.catch(error => console.log(error))


//Prog 2
const promise1 = new Promise((resolve) => {
    setTimeout(() => {
        resolve("Promise 1 finished")
    }, 2000)
})

const promise2 = new Promise((resolve) => {
  setTimeout(() => {
    resolve("Promise 2 finished")
  }, 1000)
})

Promise.race([promise1, promise2])
.then((result) => {
    console.log("Winner:", result)
})
.catch((error) => {
    console.error("Error:", error);
})



//Promise.allSettled()
function fetchUser() {
    return Promise.resolve({id: 1, name: "Leo" })
}

function fetchOrders() {
    return Promise.reject("Orders service unavailable")
}

function fetchProducts() {
    return Promise.resolve(["Laptop", "Phone"])
}

Promise.allSettled([
    fetchUser(),
    fetchOrders(),
    fetchProducts()
]).then((results) => {
    results.forEach((result, index) => {
    if (result.status === "fulfilled") {
        console.log(`Promise ${index + 1} succeeded:`, result.value)
    } else {
        console.log(`Promise ${index + 1} failed:`, result.reason)
    }
    })
})


//Promise.any()
function fetchFromServer(name, delay) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(`Data from ${name}`)
        }, delay)
    });
}

Promise.any([
    fetchFromServer("Server A", 3000),
    fetchFromServer("Server B", 1000),
    fetchFromServer("Server C", 2000)
])
.then((data) => {
    console.log(data)
})
.catch((err) => {
    console.error(err)
})
// Compare the behavior and use cases of each Promise method.

//Promise.all()
const promises = [
  Promise.resolve("A"),
  Promise.resolve("B"),
  Promise.resolve("C")
]

Promise.all(promises)
.then(result => console.log(result))


Promise.all([
  Promise.resolve("A"),
  Promise.reject("Error"),
  Promise.resolve("C")
])
.catch(err => console.log(err))


//Promise.allSettled()
Promise.allSettled([
  Promise.resolve("A"),
  Promise.reject("Error"),
  Promise.resolve("C")
])
.then(results => console.log(results))


//Promise.race()
Promise.race([
  new Promise(resolve => setTimeout(() => resolve("Fast"), 100)),
  new Promise(resolve => setTimeout(() => resolve("Slow"), 1000))
])
.then(console.log)


//Promise.any()
Promise.any([
  Promise.reject("Error 1"),
  Promise.resolve("Success"),
  Promise.resolve("Another Success")
])
.then(console.log)


//Promise.resolve()
const p = Promise.resolve(42)
p.then(console.log)


//Promise.reject()
Promise.reject(new Error("Something went wrong"))
.catch(console.error)
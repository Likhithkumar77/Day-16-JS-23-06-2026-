//
function greet() {
  console.log("Start")
  console.log("Hello")
  console.log("End")

  return "Done"
}
const result = greet()
console.log(result)


//
function* greetGenerator() {
  console.log("Start")
  yield "Hello"
  console.log("Middle")
  yield "World"
  console.log("End")
}
const gen = greetGenerator();
console.log(gen.next());
console.log(gen.next());
console.log(gen.next());
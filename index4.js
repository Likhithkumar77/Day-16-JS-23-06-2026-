//Implement Object and Array Destructuring.


//Array Destructuring:
//Without Destructuring
const numbers = [10,20,30]
const first = numbers[0]
const second = numbers[1]
const third = numbers[2]
console.log(first,second,third)


//with Destructuring
const number = [10,20,30]
const[firstt,secondd,thirdd] = number
console.log(firstt,secondd,thirdd)


//Object Destructuring:
//Without Destructuring
const student = {
    name: "Leo",
    age: 21
}
const name = student.name
const age = student.age
console.log(name,age)


//With Destructuring
const studentt = {
    namee: "Leo",
    agee: 21
}
const{namee,agee} = studentt
console.log(namee, agee)


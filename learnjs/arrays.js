
//Map() examples:-
//Syntax:- array.map(Value=>Value*2)
//example 1:doubled the numbers
// let arr=[1,2,3,4,5,6]
// let arr2=arr.map(num=>num*2)
// console.log(arr2)


// //example 2:Extract names from objects
// arr1=[
//     {name:"Amrutha",age:22},
//     {name:"Sai",age:26}

// ]
// names=arr1.map(element=>element.name)
// console.log(names)

// //example 3 : adding bonus marks
// arr1=[35,70,85,90]
// arr2=arr1.map(element=>element+5)
// console.log(arr2)



// //filter() 
// //Syntax:- array.filter(Value=>condition)
// examples:-
//example 1:Get even numbers
// arr1=[1,2,3,4,5,6]
// arr2=arr1.filter(num=>num%2===0);
// console.log(arr2)

// //example 2: Filter the adults
arr1=[
    {name:"Amrutha", age:22},
    {name:"Sangeetha", age:17}
]
arr2=arr1.filter(element=>element.age>18)
console.log(arr2)

// no parameter arrow function
const sentence = () =>{
    const string1 = "Hello Everyone"
    return string1;
}
const check1= sentence();
console.log(check1)


// single parameter 
const square = a => a*a;
console.log(square(5))


// Multi parameter 
const sum = (a,b) =>a+b;
console.log(sum(3,5));



// Multiline Arrow function
const overview = () =>{
    console.log("Multiline Arrow Funtion Output")
    result = (square(5) + sum (5,5))
    return result;

}
const outputCheck= overview();
console.log(outputCheck)

// anonymus Function (no function name)

document.getElementById('').addEventListener('click', ()=>{

})
// factorial of a number
 
// without funtion
// let number = 3;
// let result = 1;
// for(let i=1; i<=number; i++){
// result = result * i;
// }
// console.log(result);
 
 
// with function
function factorial(number){
    let result = 1;
    for(let i=1; i<=number; i++){
        result *= i;
    }
    return result;
}
 
console.log(factorial(3));
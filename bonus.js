
var createCounter = function(init) {

let count=init

return{
    increment :function(){
    return ++count
},
decrement :function(){
    return --count
},

  reset: function (){
    count=init
    return count
  
}

}
}
let output= createCounter(5)
console.log(output)
console.log(output.increment())
console.log(output.decrement())
console.log(output.reset())
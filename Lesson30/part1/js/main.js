var x=5

if (x>2) {
console.log('x is greater than two');
}else {
    console.log("x value is less than two");
}

var input = document.getElementById("input_id")
var button = document.getElementById("btn_id")
var text = document.getElementById("text_id")

button.onclick = function(){
    text.innerHTML = input.value;
}

var numri1 = document.getElementById("input1")
var numri2= document.getElementById("input2")
var butoniIMbledhjes= document.getElementById("btn2")
var pergjigja = document.getElementById("answer")

butoniIMbled.onclick = function(){
 pergjigja.innerHTML = parseInt(numri1.value) + parseInt(numri2.value)
}
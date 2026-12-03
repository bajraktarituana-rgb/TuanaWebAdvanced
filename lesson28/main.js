var butoni1 = document.getElementById("btn1");
var butoni2 = document.getElementById("btn2");


/*
var butoni3 = document.getElementById("btn3");
var butoni4 = document.getElementById("btn4");


butoni1.onlick = function(){
    alert("hello from digitalschool")

}

butoni2.onmouseover = function(){
    alert("hello from js")

}

butoni3.onmouseleave = function(){
    alert("hellooooo")

}

butoni4.onmousewheel= function(){
    alert("hi")

}*/

  var teksti = document.getElementById("teksti1");
 
  butoni1.onclick = function(){
    teksti.style.color = "red";
    teksti.style.backgroundColor = "lightgray";
    teksti.style.fontSize= "100";
    teksti.style.padding= "20";
     teksti.style.textAlign= "center";
    
    }
 
    buttoni2.onclick = function(){
        teksti.setAttribute("class", "test");
    }
let weigth = document.getElementById("weigth");
let tall = document.getElementById("tall");
let nam = document.getElementById("nam");
let button = document.getElementById("button");
let result  = document.querySelector(".result")
let span = document.querySelector("span")
var count=0;
button.onclick=function(e){
    e.preventDefault();
    let s = (tall.value/100)*(tall.value/100);
    var numResult = weigth.value/s;
    console.log(numResult)
   if(numResult<18){
        result.innerHTML=`<span>${numResult.toFixed(3)}</span>نحافه`
        result.style.color="blue";
   }
   else if(numResult<=24.9){
        result.innerHTML=`<span>${numResult.toFixed(3)}</span>وزن مثالي`
        result.style.color="green";
   }
   else if(numResult<=29.9){
        result.innerHTML=`<span>${numResult.toFixed(3)}</span>وزنك زائد`
        result.style.color="red";
   }
   else if(numResult<=34.9){
        result.innerHTML=`<span>${numResult.toFixed(3)}</span>سمنة درجة اولى`
        result.style.color="red";
   }
   else if(numResult<=39.9){
        result.innerHTML=`<span>${numResult.toFixed(3)}</span>سمنة درجة ثانية`
        result.style.color="red";
   }
   else if(numResult>=40) {
        result.innerHTML=`<span>${numResult.toFixed(3)}</span>سمنة خطيرة`
        result.style.color="red";
   }
   else {
        result.innerHTML=`incorrect`;
        result.style.color="black";
   }
   let c = window.localStorage.getItem("count");
   c++;
   window.localStorage.setItem("count" ,c);

   window.localStorage.setItem("name" + c ,nam.value);
   window.localStorage.setItem("weigth" + c,weigth.value);
   window.localStorage.setItem("tall" + c,tall.value);
  
};
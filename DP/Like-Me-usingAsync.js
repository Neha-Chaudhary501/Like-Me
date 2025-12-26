let d =async (params) => {
    let data=await fetch("https://dog.ceo/api/breeds/image/random");
    let jsondata=await data.json();
   document.querySelector("#x").src=jsondata.message;

}


let like=document.getElementById("red");
let Dislike=document.getElementById("black");
like.onclick=function (){
     like.style.backgroundColor = "red";
     Dislike.style.backgroundColor = "white";
}
Dislike.onclick=function(){
    Dislike.style.backgroundColor="grey";
    like.style.backgroundColor = "white";
}
d();



fetch("https://dog.ceo/api/breeds/image/random")
.then(x=>x.json())
.then(g=>{
    console.log(g)
return g;}
)
.then(a=>{document.querySelector("#x").src=a.message});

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




const a = [
{ nome:'Barou', prime:"100 Mihões",Time:"Ubers",foto:"img/Barou.webp",link:"img/Barou.mp4"},
{ nome:'Dom Lorenzo',prime: "250 Milhões",Time:"Ubers",foto:"img/Dom.webp",link:"img/DomLorenzo.mp4"},
{ nome:'Rin Itoshi', prime:"250 Milões",Time:"Bastard",foto:"img/download.jpg",link:"img/Itoshi.mp4"},
{ nome:'Isagi', prime:"150 Milões",Time:"Bastard",foto:"img/isagi-yoichi-blue-lock.jpg",link:"img/Isagi.mp4"},
{ nome:'Shindou', prime:"200 Milões",Time:"PXG",foto:"img/OIP.jpg",link:"img/shindou.mp4"},
{ nome:'Nagi', prime:"150 Milões",Time:"Bastard",foto:"img/images.jpg",link:"img/Nagi.mp4"},
{ nome:'Reo Mikage', prime:"85 Milões",Time:"Bastard",foto:"img/reo.jpeg",link:"img/aleatorio.mp4"},
{ nome:'Kaiser', prime:"300 Milões",Time:"Bastard",foto:"img/wp13656185.png",link:"img/Kaiser.mp4"}

]



const listJogadores = a.map(item =>{
return `

<div id="card" class = "card">
<img class="img" src=${item.foto} alt = "">
<h1>${item.nome}</h1>
<span>${item.prime}</span>
<span>${item.Time}</span>
<a href="${item.link}">Ver Ego+Aura</a>
</div>

`
}).join("")
document.querySelector("body").innerHTML = listJogadores;



const menu = [
{
name:"Zinger Burger",
image:"assets/burger.png",
description:"Crispy chicken with spicy sauce.",
calories:"650 kcal",
price:"₹249",
link:"https://menu-verse-zeta.vercel.app/?item=burger"
},

{
name:"Pepperoni Pizza",
image:"assets/piza.png",
description:"Stone baked pepperoni pizza.",
calories:"820 kcal",
price:"₹499",
link:"https://menu-verse-zeta.vercel.app/?item=pizza"
},

{
name:"T-Bone Steak",
image:"assets/steakk.png",
description:"Premium grilled steak.",
calories:"930 kcal",
price:"₹999",
link:"https://menu-verse-zeta.vercel.app/?item=steak"
},

{
name:"Comboo",
image:"assets/comboo.png",
description:"Chicken, fries and drink.",
calories:"1180 kcal",
price:"₹699",
link:"https://menu-verse-zeta.vercel.app/?item=combo"
},

{
name:"Cookiee",
image:"assets/cookiee.png",
description:"Fresh baked chocolate cookie.",
calories:"340 kcal",
price:"₹149",
link:"https://menu-verse-zeta.vercel.app/?item=cookie"
}
];

const container=document.getElementById("menu-container");

menu.forEach(item=>{

container.innerHTML+=`

<a href="${item.link}" class="card" target="_blank">

<img src="${item.image}" alt="${item.name}">

<h2>${item.name}</h2>

<p>${item.description}</p>

<div class="meta">

<span>${item.calories}</span>

<span>${item.price}</span>

</div>

<button>Know More</button>

</a>

`;

});
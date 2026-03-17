
const movies = [

{
 id:1,
 title:"Shadow Warrior",
 category:"Action",
 year:"2025",
 desc:"A fearless fighter protects his city from crime.",
 image:"https://picsum.photos/300/420?1"
},

{
 id:2,
 title:"Love Forever",
 category:"Romance",
 year:"2024",
 desc:"Two strangers meet and change each other's lives.",
 image:"https://picsum.photos/300/420?2"
},

{
 id:3,
 title:"Galaxy War",
 category:"Sci-Fi",
 year:"2025",
 desc:"Humans battle for survival across galaxies.",
 image:"https://picsum.photos/300/420?3"
},

{
 id:4,
 title:"Laugh Riot",
 category:"Comedy",
 year:"2023",
 desc:"A hilarious journey of unexpected events.",
 image:"https://picsum.photos/300/420?4"
},

{
 id:5,
 title:"Hidden Truth",
 category:"Thriller",
 year:"2024",
 desc:"A detective uncovers dangerous secrets.",
 image:"https://picsum.photos/300/420?5"
}

];
function showInfo(title,desc){

document.getElementById("popup").style.display="flex";

document.getElementById("popupContent").innerHTML=`
<h2>${title}</h2>
<p>${desc}</p>
<button onclick="closePopup()">Close</button>
`;
}

function closePopup(){
document.getElementById("popup").style.display="none";
}
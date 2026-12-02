let world = document.getElementById("world");
let myNewElement;

let myMap = [
    {
        name: "front",
        opacity: 0.7,
        bgColor: "blueviolet"
    }, 
    {
        name: "back",
        opacity: 0.7,
        bgColor: "black"
    }, 
    {
        name: "top",
        opacity: 0.7, 
        bgColor: "rgb(243, 26, 11)"
    }, 
    {
        name: "bottom",
        opacity: 0.7,
        bgColor: "rgb(241, 198, 4)"
    }
];

for (i = 0; i < myMap.length; i++) {
    myNewElement = document.createElement("div");
    myNewElement.id = myMap[i].name;
    myNewElement.style.position = "absolute";
    myNewElement.style.opacity = myMap[i].opacity;
    myNewElement.style.backgroundColor = myMap[i].bgColor;
    world.appendChild(myNewElement);
}


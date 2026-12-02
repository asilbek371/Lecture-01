let world = document.getElementById("world");
let myNewElement;

for (i = 0; i < myMap.length; i++) {
    myNewElement = document.createElement("div");
    myNewElement.id = myMap[i].name;
    myNewElement.style.position = "absolute";
    myNewElement.style.opacity = myMap[i].opacity;
    myNewElement.style.backgroundColor = myMap[i].bgColor;
    world.appendChild(myNewElement);
}


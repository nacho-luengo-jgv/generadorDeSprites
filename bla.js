let padre = document.getElementById("padre");
padre.setAttribute("position","relative")
/*let hijo1 = document.createElement("P");
hijo1.innerHTML = "PACO PACO";
padre.appendChild(hijo1);
let hijo2 = document.createElement("div");
hijo2.className = "circulo";
/// hijo2.innerHTML="O";
padre.appendChild(hijo2);
let hijo3 = document.createElement("div");
hijo3.className = "circuloRojo";
padre.appendChild(hijo3);
let hijo4 = document.createElement("ul");
hijo4.innerHTML = "Caballeros del zodiaco";
padre.appendChild(hijo4);
let li1 = document.createElement("li");
let li2 = document.createElement("li");
li1.innerHTML = "Seiya";
li2.innerHTML = "Sergiu";
hijo4.appendChild(li1);
hijo4.appendChild(li2);
let hijo5 = document.createElement("div");
hijo5.className="cuadradoRosa";
padre.appendChild(hijo5);

let cain=document.createElement("input")
cain.setAttribute("type","button")
cain.setAttribute("value","Matar a hijo")
cain.setAttribute("id","maduro")
cain.setAttribute("class","circulo")
padre.appendChild(cain)

cain.addEventListener("click",elimino)

function elimino(){
    let elimino=prompt("Elegi el hijo a eliminar: ")
    console.log("HOLAAAAA"+elimino)
    
         if(elimino==1){
            padre.removeChild(hijo1);
         }
         else if(elimino==2){
            padre.removeChild(hijo2);
        }
        else if(elimino==3){
            padre.removeChild(hijo3);
        }else if(elimino==4){
            padre.removeChild(hijo4)
        }else{
            alert("NO EXISTE");
        }
    }

*/
let sprite0=document.createElement("div")
let sprite1=document.createElement("div")
let sprite2=document.createElement("div")
let sprite3=document.createElement("div")
let sprite4=document.createElement("div")

padre.appendChild(sprite0)
padre.appendChild(sprite1)
padre.appendChild(sprite2)
padre.appendChild(sprite3)
padre.appendChild(sprite4)
sprite0.className="messi"
sprite1.className="julian"
sprite2.className="griezmann"
sprite3.className="scaloni"
sprite4.className="ronaldinho"

    
    let randomIzq,randomTop
    function randomIzquierda(){
        randomIzq=Math.floor(Math.random()*900)
        return randomIzq
    }
    function randomTope(){
         randomTop=Math.floor(Math.random()*500)
         return randomTop
    }
    randomIzq=randomIzquierda()
    randomTop=randomTope()
    sprite0.style.marginLeft=randomIzq+"px"
    sprite0.style.marginTop=randomTop+"px"
    randomIzq=randomIzquierda()
    randomTop=randomTope()
    sprite1.style.marginLeft=randomIzq+"px"
    sprite1.style.marginTop=randomTop+"px"
    randomIzq=randomIzquierda()
    randomTop=randomTope()
    sprite2.style.marginLeft=randomIzq+"px"
    sprite2.style.marginTop=randomTop+"px"
    randomIzq=randomIzquierda()
    randomTop=randomTope()
    sprite3.style.marginLeft=randomIzq+"px"
    sprite3.style.marginTop=randomTop+"px"
    randomIzq=randomIzquierda()
    randomTop=randomTope()
    sprite4.style.marginLeft=randomIzq+"px"
    sprite4.style.marginTop=randomTop+"px"


let botonElimino=document.createElement("input");
botonElimino.setAttribute("type", "button");
botonElimino.setAttribute("value", "Eliminar");

padre.appendChild(botonElimino);

let crear=document.createElement("input")
crear.setAttribute("type","button")
crear.setAttribute("value","Crear")
padre.appendChild(crear)

botonElimino.addEventListener("click",eliminoTodo)

function eliminoTodo(){
    padre.removeChild(sprite0)
    padre.removeChild(sprite1)
    padre.removeChild(sprite2)
    padre.removeChild(sprite3)
    padre.removeChild(sprite4)
}
crear.addEventListener("click",creoTodo)

function creoTodo(){
    padre.appendChild(sprite0)
    padre.appendChild(sprite1)
    padre.appendChild(sprite2)
    padre.appendChild(sprite3)
    padre.appendChild(sprite4)
}
let input1=document.getElementById("input1")
let input2=document.getElementById("input2")
let input3=document.getElementById("input3")
let boton=document.getElementById("boton")
let caja1=document.getElementById("caja1")
let arreglo=[]

boton.addEventListener("click",suma)
function suma(){


    const objeto={
   r1:input1.value,
   r2:Number=input2.value,
   r3:input3
}
arreglo.push(objeto)

caja1.innerHTML=caja1.innerHTML+`<div>
<p>${objeto.r1}</p>
<p>${objeto.r2}</p>
<p>${objeto.r3}</p>
</div>`
}
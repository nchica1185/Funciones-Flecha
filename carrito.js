const readline = require("readline");

const rl = readline.createInterface({
input:process.stdin,
output:process.stdout
});

let carrito=[];

const agregarProducto=(nombre,precio,cantidad)=>{
carrito.push({nombre,precio,cantidad});
};

const mostrarCarrito=()=>{
carrito.map(p=>{
console.log(p.nombre, p.precio, p.cantidad);
});
};

const totalCompra=()=>{
let total=carrito.reduce((acc,p)=> acc + (p.precio*p.cantidad),0);
console.log("Total a pagar:", total);
};

let opcion;

function menu(){

console.log("\n1 Agregar producto");
console.log("2 Ver carrito");
console.log("3 Total compra");
console.log("4 Salir");

rl.question("Opción: ", op=>{

opcion=parseInt(op);

switch(opcion){

case 1:
rl.question("Nombre: ", n=>{
rl.question("Precio: ", p=>{
rl.question("Cantidad: ", c=>{
agregarProducto(n,parseInt(p),parseInt(c));
menu();
});
});
});
break;

case 2:
mostrarCarrito();
menu();
break;

case 3:
totalCompra();
menu();
break;

case 4:
rl.close();
break;

}

});

}

menu();
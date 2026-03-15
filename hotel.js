const readline = require("readline");

const rl = readline.createInterface({
input: process.stdin,
output: process.stdout
});

let habitaciones = [
{numero:101, tipo:"simple", precio:100, disponible:true},
{numero:102, tipo:"doble", precio:150, disponible:true},
{numero:103, tipo:"suite", precio:300, disponible:true}
];

const mostrarDisponibles = () =>{
let libres = habitaciones.filter(h => h.disponible);
console.log("Habitaciones disponibles:");
libres.map(h => console.log(h.numero, h.tipo, "$"+h.precio));
};

const reservar = (num) =>{
habitaciones.map(h=>{
if(h.numero == num && h.disponible){
h.disponible=false;
console.log("Habitación reservada");
}
});
};

const cancelar = (num)=>{
habitaciones.map(h=>{
if(h.numero == num){
h.disponible=true;
console.log("Reserva cancelada");
}
});
};

const totalPrecios = ()=>{
let total = habitaciones.reduce((acc,h)=> acc + h.precio,0);
console.log("Total precios habitaciones:", total);
};

let opcion;

function menu(){
console.log("\n1 Ver disponibles");
console.log("2 Reservar");
console.log("3 Cancelar");
console.log("4 Total precios");
console.log("5 Salir");

rl.question("Opción: ", (op)=>{
opcion = parseInt(op);

switch(opcion){

case 1:
mostrarDisponibles();
menu();
break;

case 2:
rl.question("Número habitación: ", n=>{
reservar(parseInt(n));
menu();
});
break;

case 3:
rl.question("Número habitación: ", n=>{
cancelar(parseInt(n));
menu();
});
break;

case 4:
totalPrecios();
menu();
break;

case 5:
rl.close();
break;

}
});
}

menu();


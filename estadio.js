const readline = require("readline");

const rl = readline.createInterface({
input:process.stdin,
output:process.stdout
});

let boletas=[
{asiento:1,precio:50,vendida:false},
{asiento:2,precio:50,vendida:false},
{asiento:3,precio:50,vendida:false},
{asiento:4,precio:50,vendida:false}
];

const disponibles=()=>{
let libres=boletas.filter(b=>!b.vendida);
libres.map(b=>console.log("Asiento",b.asiento));
};

const comprar=(num)=>{
boletas.map(b=>{
if(b.asiento==num && !b.vendida){
b.vendida=true;
console.log("Boleta comprada");
}
});
};

const totalVentas=()=>{
let total=boletas
.filter(b=>b.vendida)
.reduce((acc,b)=>acc+b.precio,0);

console.log("Total ventas:", total);
};

let opcion;

function menu(){

console.log("\n1 Ver asientos disponibles");
console.log("2 Comprar boleta");
console.log("3 Total ventas");
console.log("4 Salir");

rl.question("Opción: ", op=>{

opcion=parseInt(op);

switch(opcion){

case 1:
disponibles();
menu();
break;

case 2:
rl.question("Número asiento: ", n=>{
comprar(parseInt(n));
menu();
});
break;

case 3:
totalVentas();
menu();
break;

case 4:
rl.close();
break;

}

});

}

menu();
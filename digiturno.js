const readline = require("readline");

const rl = readline.createInterface({
input:process.stdin,
output:process.stdout
});

let turnos=[];
let atendidos=[];
let contador=1;

const generarTurno=()=>{
turnos.push({numero:contador});
console.log("Turno generado:", contador);
contador++;
};

const verTurnos=()=>{
turnos.map(t=>console.log("Turno:",t.numero));
};

const atenderTurno=()=>{
if(turnos.length>0){
let turno=turnos.shift();
atendidos.push(turno);
console.log("Atendiendo turno", turno.numero);
}else{
console.log("No hay turnos");
}
};

let opcion;

function menu(){

console.log("\n1 Generar turno");
console.log("2 Ver turnos");
console.log("3 Atender turno");
console.log("4 Salir");

rl.question("Opción: ", op=>{

opcion=parseInt(op);

switch(opcion){

case 1:
generarTurno();
menu();
break;

case 2:
verTurnos();
menu();
break;

case 3:
atenderTurno();
menu();
break;

case 4:
rl.close();
break;

}

});

}

menu();
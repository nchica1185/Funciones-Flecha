const readline = require("readline");

const rl = readline.createInterface({
input: process.stdin,
output: process.stdout
});

let cuentas = [
{numero:1, nombre:"Juan", saldo:1000},
{numero:2, nombre:"Ana", saldo:2000}
];

let cuentaActual=null;

const identificarCuenta = (num)=>{
let resultado = cuentas.filter(c => c.numero == num);
if(resultado.length>0){
cuentaActual = resultado[0];
console.log("Bienvenido", cuentaActual.nombre);
}else{
console.log("Cuenta no encontrada");
}
};

const consultarSaldo = ()=>{
console.log("Saldo:", cuentaActual.saldo);
};

const depositar = (valor)=>{
cuentaActual.saldo += valor;
console.log("Depósito realizado");
};

const transferir = (num, valor)=>{
cuentas.map(c=>{
if(c.numero == num){
if(cuentaActual.saldo >= valor){
cuentaActual.saldo -= valor;
c.saldo += valor;
console.log("Transferencia realizada");
}else{
console.log("Saldo insuficiente");
}
}
});
};

let opcion;

function menu(){

console.log("\n1 Identificar cuenta");
console.log("2 Consultar saldo");
console.log("3 Depositar");
console.log("4 Transferir");
console.log("5 Salir");

rl.question("Opción: ", op=>{

opcion=parseInt(op);

switch(opcion){

case 1:
rl.question("Número cuenta: ", n=>{
identificarCuenta(parseInt(n));
menu();
});
break;

case 2:
consultarSaldo();
menu();
break;

case 3:
rl.question("Valor: ", v=>{
depositar(parseInt(v));
menu();
});
break;

case 4:
rl.question("Cuenta destino: ", n=>{
rl.question("Valor: ", v=>{
transferir(parseInt(n), parseInt(v));
menu();
});
});
break;

case 5:
rl.close();
break;

}

});
}

menu();
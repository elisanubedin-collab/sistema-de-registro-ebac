

var registro = [
    {nombre: "Elisa Ramos", edad: "30" , zonaResidencia: "CDMX", nombrePrograma: "Desarrollador Front End de Cero a Pro", email: "elisanubedin@gmail.com", telefono: "5580962540", activo:"si y no"},
    {nombre: "Maria Hubert", edad: "34" , zonaResidencia: "Edo Mex", nombrePrograma: "Desarrollador Back End con Python", email: "maria@ebac.mx", telefono: "5564391949", activo:"si y no",},
   ];






console.log("Sistema. EBAC de Registro de Alumnos");

function agregarAlumno(){
var nombre = prompt("Ingresa el nombre del alumno");
var zonaResidencia = prompt("Ingresa la zona de residencia del alumno");
var edad = prompt("Ingresa la edad del alumno");
var nombrePrograma = prompt("Ingresa el programa a estudiar del alumno");
var email = prompt("Ingresa el correo electronico del alumno");
var agregarAlumno = prompt("Ingresa agregar alumno");

var nuevoAlumno = {nombre: nombre, edad: edad, zonaResidencia: zonaResidencia, nombrePrograma: nombrePrograma, email: email};

registro.push(nuevoAlumno);

}

function consultarRegistros(){ 
    for (var i = 0; i < registro.length; i++){
        console.log("Nombre :" + registro[i].nombre);
        console.log("Edad :" + registro[i].edad);
        console.log("Zona de residencia :" + registro[i].zonaResidencia);
        console.log("Nombre del programa :" + registro[i].nombrePrograma);
        console.log("Email :" + registro [i].email);
        console.log("Agregar alumno :" + registro[i].agregarAlumno)
    };
}

do{

var opcion = prompt ("Seleccione una opcion: \n1. Agregar registro \n2. Consultar registro de los nuevos alumnos \n3. Eliminar registro \n4. Salir");

if (opcion === "1"){
    agregarAlumno();
} else if (opcion === "2"){ 
    consultarRegistros();
} else if (opcion === "3"){
    alert("Eliminar registro de alumno");
}else if("Salida"){
    alert("Salir del sistema");
}else{
    alert("Opcion invalida, elige otra");
}


var continuar = prompt ("Deseas hacer otra acción? (S/N)")

} while(continuar === "s" );









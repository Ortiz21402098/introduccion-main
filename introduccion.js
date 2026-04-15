function guardar(){
    var nombre = document.getElementById("nombre").value
    var apellido = document.getElementById("apellido").value
    var edad = document.getElementById("edad").value

    document.getElementById("mostrar").innerHTML = "Bienvenido sr " + nombre + apellido + " su edad es " + edad;
}
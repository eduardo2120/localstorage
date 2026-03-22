function guardarDatos(clave, objeto) {
    const objetoString = JSON.stringify(objeto);
    localStorage.setItem(clave, objetoString);
}
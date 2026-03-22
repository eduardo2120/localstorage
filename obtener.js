function obtenerDatos(clave) {
    const datos = localStorage.getItem(clave);

    if (datos !== null) {
        return JSON.parse(datos);
    } else {
        return null;
    }
}
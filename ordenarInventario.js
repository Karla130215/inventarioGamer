export function ordenarProductos(array){

    return console.log(`El arreglo ordendo Alfabeticamente:
    ${array.sort((a, b) => a.localeCompare(b))}`);
}
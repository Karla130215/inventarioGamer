export function mostrarInventario(arreglo){
   if (!arreglo || arreglo.length === 0) {
        console.log("El inventario está vacío.");
        return;
    }

    arreglo.forEach(producto => console.log(producto));

}
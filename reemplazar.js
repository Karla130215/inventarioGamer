import { mostrarInventario } from "./mostrarInventario.js";
export function reemplazarProducto(arreglo,indice,elementosEliminar,nuevoProducto){

arreglo.splice(indice,elementosEliminar,nuevoProducto);
console.log(`El arreglo remplazo  en el indice: ${indice}  
    por el producto nuevo: ${nuevoProducto}`);
    mostrarInventario(arreglo);

}
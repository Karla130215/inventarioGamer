import { mostrarInventario } from './mostrarInventario.js';
export function eliminaUltimoProducto(array) {
    const eliminado = array.pop();
    console.log(`Producto eliminado ${eliminado}`)
    mostrarInventario(array);

   
}

import { mostrarInventario } from './mostrarInventario.js';
export function agregarProducto(arreglo, producto) {
  arreglo.push(producto);

  console.log(`Producto agregado:${producto}`);
  console.log(`Inventario Actualizado: `);
  mostrarInventario(arreglo);
    
}

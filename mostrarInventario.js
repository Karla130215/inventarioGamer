export function mostrarInventario(arreglo) {
  if (!arreglo || arreglo.length === 0) {
    console.log("El inventario está vacío.");
    return;
  }
  console.log("Inventario actual");
  arreglo.forEach((producto,i) => {
    
  console.log(`${i+1}.- ${producto}`); 
});
}


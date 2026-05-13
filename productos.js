 import { mostrarInventario } from './mostrarInventario.js';
 import { agregarProducto } from './agregarProducto.js';
 import { eliminaUltimoProducto } from './eliminarProducto.js';
 import {reemplazarProducto} from './reemplazar.js'
 import { buscarProducto } from './buscarProducto.js'
 import { ordenarProductos } from './ordenarInventario.js';
 import { mostrarCantidad } from './mostrarCantidad.js';

let productos=["Mouse","Teclado","Monitor","Audifonos"];
let productoNuevo="Silla Gamer";
let index=1;
let noProductoReemplazar=1;
let elementoBuscar="Mouse";

mostrarInventario(productos);
agregarProducto(productos,productoNuevo);
eliminaUltimoProducto(productos);
buscarProducto(productos,elementoBuscar);
reemplazarProducto(productos,index,noProductoReemplazar,productoNuevo);
ordenarProductos(productos);
mostrarCantidad(productos);





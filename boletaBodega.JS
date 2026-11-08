// 1.Catálogo de productos para bodega
const catalogo = [
  { nombre: "Arroz", categoria: "Abarrotes", precio: 6.5, stock: 20 },
  { nombre: "Chocolate", categoria: "Golosinas", precio: 3.5, stock: 8 },
  { nombre: "Leche", categoria: "Lacteos", precio: 4.5, stock: 12 },
  { nombre: "Cafe", categoria: "Abarrotes", precio: 8.5, stock: 13 },
  { nombre: "Yogurt", categoria: "Lacteos", precio: 10.5, stock: 8 },
  { nombre: "Azucar", categoria: "Abarrotes", precio: 5,stock: 15 },
  { nombre: "Fideos", categoria: "Abarrotes", precio: 4.0, stock: 18 },
  { nombre: "Atun", categoria: "Conservas", precio: 7.5, stock: 6 }
];

// 2.Carrito de compra (quiere pedir el cliente)
const carrito = [
  { producto: "Arroz", cantidad: 5 },
  { producto: "Chocolate", cantidad: 4 },
  { producto: "Yogurt", cantidad: 10 },// pide más del stock (8)
  { producto: "Cafe", cantidad: 6 },
  { producto: "Atun", cantidad: 3 },
  { producto: "Fideos", cantidad: 8 },
  { producto: "Galletas", cantidad: 1 }// no existe en el catálogo
];

// 3. buscarProducto: devuelve el producto o undefined si no existe
function buscarProducto(catalogo, nombre) {
  return catalogo.find(producto => producto.nombre === nombre);
}

//como probar la busqueda 
const resultado = buscarProducto(catalogo, "Arroz");
console.log(resultado);


// 4. calcularSubtotal: subtotal de una línea
function calcularSubtotal(precio, cantidad) { 
  return precio * cantidad;
}


// 5. calcularIgv: tasa como parámetro con valor por defecto
function calcularIgv(monto, tasa = 0.18) {
  return monto * tasa;
}






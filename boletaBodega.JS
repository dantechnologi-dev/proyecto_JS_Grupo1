// 1.Catálogo de productos para bodega
const catalogo = [
  { nombre: "Arroz", categoria: "Abarrotes", precio: 6.5, stock: 20 },
  { nombre: "Chocolate", categoria: "Golosinas", precio: 3.5, stock: 8 },
  { nombre: "Leche", categoria: "Lacteos", precio: 4.5, stock: 12 },
  { nombre: "Cafe", categoria: "Abarrotes", precio: 8.5, stock: 13 },
  { nombre: "Yogurt", categoria: "Lacteos", precio: 10.5, stock: 8 },
  { nombre: "Azucar", categoria: "Abarrotes", precio: 5, stock: 15 },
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




// 4. calcularSubtotal: subtotal de una línea
function calcularSubtotal(precio, cantidad) {
  return precio * cantidad;
}


// 5. calcularIgv: tasa como parámetro con valor por defecto
function calcularIgv(monto, tasa = 0.18) {
  return monto * tasa;
}


// 6. verificarStock: comprueba si hay suficiente stock
//devuelve true o false
function verificarStock(producto, cantidad) {
  return producto.stock >= cantidad;
}


// PASO A: revisar el carrito y avisar los problemas
// Contador de pedidos rechazados por falta de stock. Empieza en 0.
let lineasSinStock = 0;


// "por cada pedido del carrito, haz lo siguiente".
// En cada vuelta, "linea" es UN pedido distinto:
//   vuelta 1 -> { producto: "Arroz", cantidad: 5 }
//   vuelta 2 -> { producto: "Chocolate", cantidad: 4 }

for (const linea of carrito) {

  // linea.producto  (ej. "Arroz").
  // Con ese nombre buscamos la ficha completa en el catálogo.

  const producto = buscarProducto(catalogo, linea.producto);


  // Caso 1: el producto no existe en el catálogo (ej. Galletas).
  if (producto === undefined) {
    console.log("El producto " + linea.producto + " no existe.");

    // Caso 2: existe, pero no alcanza el stock.
    // linea.cantidad es lo que pide el cliente; producto.stock es lo que hay.
  } else if (verificarStock(producto, linea.cantidad) === false) {
    console.log("No hay stock suficiente de " + producto.nombre);
    lineasSinStock = lineasSinStock + 1;
  }
  // Si existe y hay stock, aquí no se hace nada: se atiende en el PASO B
}

// PASO B: imprimir la boleta y  sumar lo que sí se vende
let totalSubtotal = 0;
let totalUnidades = 0;
let nombreMasCaro = "";
let precioMasCaro = 0;

console.log("========== BOLETA DE VENTA ==========");
console.log("Producto | Cantidad | Precio | Subtotal");


// Volvemos a recorrer el carrito, otra vez un pedido ("linea") por vuelta.

for (const linea of carrito) {
  const producto = buscarProducto(catalogo, linea.producto);


  // Solo entran los pedidos buenos: el producto existe (!== undefined)
  // Y (&&) alcanza el stock. Los demás se saltan y no se cobran.
  if (producto !== undefined && verificarStock(producto, linea.cantidad)) {

    const subtotal = calcularSubtotal(producto.precio, linea.cantidad);

    console.log(producto.nombre + " | " + linea.cantidad + " | S/ " + producto.precio.toFixed(2) + " | S/ " + subtotal.toFixed(2));

    //Sumamos
    totalSubtotal = totalSubtotal + subtotal;
    totalUnidades = totalUnidades + linea.cantidad;



    // Buscar el más caro: "precioMasCaro" es el récord actual.
    // Si este producto cuesta más que el récord, lo reemplaza.
    if (producto.precio > precioMasCaro) {
      precioMasCaro = producto.precio;
      nombreMasCaro = producto.nombre;
    }
  }
}

// 7. Descuento
let descuento = 0;
if (totalSubtotal > 100) {
  descuento = totalSubtotal * 0.10;
}

// Totales
const montoGravado = totalSubtotal - descuento;

const igv = calcularIgv(montoGravado);// 18 % del monto gravado

const totalPagar = montoGravado + igv;// lo que paga el cliente


console.log("-------------------------------------");
console.log("Monto gravado: S/ " + montoGravado.toFixed(2));
console.log("Descuento: S/ " + descuento.toFixed(2));
console.log("IGV (18%): S/ " + igv.toFixed(2));
console.log("TOTAL A PAGAR: S/ " + totalPagar.toFixed(2));

// Resumen final
console.log("========== RESUMEN FINAL ==========");
console.log("Unidades vendidas: " + totalUnidades);
console.log("Líneas rechazadas por falta de stock: " + lineasSinStock);
console.log("Producto más caro: " + nombreMasCaro);
console.log("Total recaudado: S/ " + totalPagar.toFixed(2));
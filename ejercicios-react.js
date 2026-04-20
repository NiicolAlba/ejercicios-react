/* ============================================================
   CONSTANTES Y DATOS INICIALES
   ============================================================ */
const productos = [
  { nombre: "Laptop", precio: 1200, cantidad: 5 },
  { nombre: "Mouse", precio: 25, cantidad: 20 },
  { nombre: "Teclado", precio: 45, cantidad: 15 },
  { nombre: "Monitor", precio: 300, cantidad: 7 },
  { nombre: "USB", precio: 10, cantidad: 50 } 
];

// Función auxiliar para mostrar resultados en la página
function mostrarResultado(titulo, resultado) {
  document.body.innerHTML += `<h3>📌 ${titulo}</h3>`;
  document.body.innerHTML += `<pre>${JSON.stringify(resultado, null, 2)}</pre>`;
  document.body.innerHTML += `<hr>`;
}

// Limpiar la página antes de mostrar resultados
document.body.innerHTML = `<h1>📊 RESULTADOS DE LOS EJERCICIOS</h1>`;

/* ============================================================
   EJERCICIO 1: OPERACIONES BASICAS
   ============================================================ */

// 1. map - nombres en mayúscula
const nombresMayuscula = productos.map(p => p.nombre.toUpperCase());
mostrarResultado("Ejercicio 1.1 - Nombres en mayúscula", nombresMayuscula);

// 2. filter - productos con precio menor a 50
const precioMenor50 = productos.filter(p => p.precio < 50);
mostrarResultado("Ejercicio 1.2 - Productos con precio menor a 50", precioMenor50);

// 3. find - buscar producto "Monitor"
const monitor = productos.find(p => p.nombre === "Monitor");
mostrarResultado("Ejercicio 1.3 - Producto 'Monitor'", monitor);

// Pregunta adicional: producto que no existe
const noExiste = productos.find(p => p.nombre === "Tablet");
mostrarResultado("Ejercicio 1.4 - Producto que no existe (Tablet)", noExiste);

/* ============================================================
   EJERCICIO 2: ANALISIS DE INVENTARIO
   ============================================================ */

// 1. Filtrar productos con cantidad menor a 10
const bajoStock = productos.filter(p => p.cantidad < 10);
mostrarResultado("Ejercicio 2.1 - Productos con bajo stock (cantidad < 10)", bajoStock);

// 2. Usar map para crear objetos con nombre y valorTotal
const bajoStockDetalle = bajoStock.map(p => ({
  nombre: p.nombre,
  valorTotal: p.precio * p.cantidad
}));
mostrarResultado("Ejercicio 2.2 - Detalle de bajo stock (nombre + valorTotal)", bajoStockDetalle);

// 3. Usar reduce para calcular el valor total de esos productos
const totalBajoStock = bajoStock.reduce((acc, p) => {
  return acc + (p.precio * p.cantidad);
}, 0);
mostrarResultado("Ejercicio 2.3 - Valor total de productos con bajo stock", totalBajoStock);

/* ============================================================
   EJERCICIO 3: USO AVANZADO DE REDUCE
   ============================================================ */

// 1. Calcular el valor total de todo el inventario
const valorTotalInventario = productos.reduce((acc, p) => {
  return acc + (p.precio * p.cantidad);
}, 0);
mostrarResultado("Ejercicio 3.1 - Valor total de TODO el inventario", valorTotalInventario);

// 2. Obtener el producto con mayor cantidad en stock
const mayorCantidad = productos.reduce((max, p) => {
  return (p.cantidad > max.cantidad) ? p : max;
});
mostrarResultado("Ejercicio 3.2 - Producto con mayor cantidad en stock", mayorCantidad);

// 3. Crear objeto con caros y baratos
const clasificados = productos.reduce((acc, p) => {
  if (p.precio > 100) {
    acc.caros.push(p);
  } else {
    acc.baratos.push(p);
  }
  return acc;
}, { caros: [], baratos: [] });
mostrarResultado("Ejercicio 3.3 - Clasificación por precio (caros > 100 / baratos ≤ 100)", clasificados);

/* ============================================================
   RETO EXTRA
   ============================================================ */

// Obtener nombres de productos con más de 10 unidades
const nombresMasDe10 = productos.reduce((acc, p) => {
  if (p.cantidad > 10) {
    acc.push(p.nombre);
  }
  return acc;
}, []);
mostrarResultado("RETO EXTRA - Nombres con más de 10 unidades", nombresMasDe10);

// Mensaje final
document.body.innerHTML += `<h2 style="color: green;">✅ ¡EJERCICIOS COMPLETADOS!</h2>`;
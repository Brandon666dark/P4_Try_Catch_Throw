// 1. Historial 
const historial = []; 

/**
 * 2. Logica de operaciones y Validaciones */
function calcularOperacion(v1, v2, operacion) {
    // Validacion: No se permitan campos vacios
    if (v1 === "" || v2 === "" || operacion === "") {
        throw "Error: No se permiten campos vacios.";
    }

    const num1 = Number(v1);
    const num2 = Number(v2);

    // Validacion: Ambos valores ingresados sean numericos
    if (isNaN(num1) || isNaN(num2)) {
        throw "Error: Datos no numericos. Ingrese solo numeros.";
    }

    let resultado;
    switch (operacion) {
        case "suma":
            resultado = num1 + num2;
            break;
        case "resta":
            resultado = num1 - num2;
            break;
        case "multiplicacion":
            resultado = num1 * num2;
            break;
        case "division":
            // Validacion: El divisor no sea 0
            if (num2 === 0) {
                throw "Error: Division entre cero no permitida.";
            }
            resultado = num1 / num2;
            break;
        default:
            // Validacion: La operación sea valida
            throw "Error: La operación ingresada no es valida.";
    }
    return resultado;
}

/**
 * 3. Manipulación del DOM y Manejo de Errores
 */
document.getElementById("btnCalcular").addEventListener("click", () => {
    const v1 = document.getElementById("val1").value;
    const v2 = document.getElementById("val2").value;
    const op = document.getElementById("operacion").value;
    const resDiv = document.getElementById("resultado");

    // try...catch para controlar posibles errores
    try {
        const res = calcularOperacion(v1, v2, op);
        
        // resultado 
        resDiv.textContent = `Resultado: ${res}`;
        resDiv.className = "mensaje exito";
        
        // Actualizar historial 
        historial.push(`${op.toUpperCase()}: ${v1} y ${v2} = ${res}`);
        actualizarHistorial();
        
    } catch (error) {
        // Manejo de la excepcion: muestra mensaje amigable y registro tecnico
        resDiv.textContent = error;
        resDiv.className = "mensaje error";
        console.error("Detalle tecnico del error:", error);
        
    } finally {
        // Bloque finally: se ejecuta siempre al finalizar
        console.log("La operacion ha finalizado.");
    }
});

/**
 * 4. Funcion para mostrar el historial en pantalla
 */
function actualizarHistorial() {
    const lista = document.getElementById("historial");
    lista.innerHTML = ""; // Limpiar lista previa
    historial.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item;
        lista.appendChild(li);
    });
}
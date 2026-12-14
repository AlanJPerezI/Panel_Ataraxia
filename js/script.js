
// ESPERAR A QUE CARGUE LA PÁGINA
$(document).ready(function() {

    // 1. EVENTO KEYUP: BUSCAR PRODUCTOS
    $("#buscador").on("keyup", function() {

        let busqueda = $(this).val().toLowerCase();
        let resultados = 0;

        $("#tabla-inventario tr").each(function() {

            let producto = $(this).find("td:first").text().toLowerCase();

            if (producto.includes(busqueda)) {
                $(this).show();
                resultados++;
            } else {
                $(this).hide();
            }
        });

        // MOSTRAR MENSAJE SI NO HAY RESULTADOS
        $("#sin-resultados").remove();

        if (resultados === 0) {
            $("#tabla-inventario").closest("table")
                .after('<p id="sin-resultados">No se encontraron productos.</p>');
        }
    });

    // 2. EVENTO KEYDOWN: LIMPIAR CON ESCAPE
    $("#buscador").on("keydown", function(event) {

        if (event.key === "Escape") {
            $(this).val("");
            $("#tabla-inventario tr").show();
            $("#sin-resultados").remove();
        }
    });

    // 3. EVENTO CLICK: MOSTRAR U OCULTAR EMPLEADOS
    $("#boton-empleados").on("click", function() {
        $("#lista-empleados").slideToggle();
    });

    // 4. EVENTO HOVER: INTERACTUAR CON LAS TARJETAS
    $(".tarjeta").hover(
        function() {
            $(this).css("background-color", "#374151");
        },
        function() {
            $(this).css("background-color", "#111827");
        }
    );

    // 5. EFECTO FADEIN: APARECER TARJETAS
    $(".tarjeta").hide().fadeIn(1000);

});

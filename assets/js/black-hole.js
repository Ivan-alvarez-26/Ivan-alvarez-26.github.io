document.addEventListener("DOMContentLoaded", function () {

  /* ========================================================
     ELEMENTOS PRINCIPALES
     ======================================================== */

  const links =
    document.querySelectorAll(".black-hole-link");

  const overlay =
    document.getElementById(
      "black-hole-transition"
    );


  /*
     Si por alguna razón el overlay no existe,
     dejamos que los enlaces funcionen normalmente.
  */

  if (!overlay) {
    return;
  }


  const blackHole =
    overlay.querySelector(".black-hole");


  if (!blackHole) {
    return;
  }


  /* ========================================================
     CONFIGURAR CADA LINK BLACK-HOLE
     ======================================================== */

  links.forEach(function (link) {

    link.addEventListener(
      "click",
      function (event) {


        /* ==================================================
           EVITAR COMPORTAMIENTO NORMAL
           ================================================== */

        event.preventDefault();


        /*
           Evita ejecutar la animación dos veces
           si el usuario hace varios clics.
        */

        if (
          document.body.classList.contains(
            "black-hole-active"
          )
        ) {
          return;
        }


        const targetURL =
          link.href;


        /* ==================================================
           LOCALIZAR EL PUNTO DONDE SE HIZO CLIC
           ================================================== */

        const linkRect =
          link.getBoundingClientRect();


        /*
           Centro del enlace seleccionado.
        */

        const blackHoleX =
          linkRect.left +
          linkRect.width / 2;


        const blackHoleY =
          linkRect.top +
          linkRect.height / 2;


        /* ==================================================
           POSICIONAR EL AGUJERO NEGRO
           ================================================== */

        blackHole.style.left =
          blackHoleX + "px";


        blackHole.style.top =
          blackHoleY + "px";


        /* ==================================================
           ACTIVAR TRANSICIÓN
           ================================================== */

        document.body.classList.add(
          "black-hole-active"
        );


        /* ==================================================
           SELECCIONAR ELEMENTOS DE LA PÁGINA
           ==================================================

           Cada elemento será tratado como un objeto
           independiente que cae hacia el agujero negro.

           Puedes agregar o quitar selectores aquí.
        ================================================== */

        const elements =
          document.querySelectorAll(
            `
            #main h1,
            #main h2,
            #main h3,
            #main h4,
            #main p,
            #main li,
            #main hr,
            #main .btn,
            #main table,
            #main img,
            #main video,
            .sidebar,
            .masthead
            `
          );


        /* ==================================================
           ESPAGUETIFICACIÓN
           ================================================== */

        elements.forEach(
          function (element) {


            /*
               No queremos transformar el propio overlay.
            */

            if (
              overlay.contains(element)
            ) {
              return;
            }


            const rect =
              element.getBoundingClientRect();


            /*
               Centro del elemento.
            */

            const elementX =
              rect.left +
              rect.width / 2;


            const elementY =
              rect.top +
              rect.height / 2;


            /* ==============================================
               VECTOR HACIA EL AGUJERO NEGRO
               ============================================== */

            const deltaX =
              blackHoleX -
              elementX;


            const deltaY =
              blackHoleY -
              elementY;


            /* ==============================================
               DISTANCIA
               ============================================== */

            const distance =
              Math.sqrt(
                deltaX * deltaX +
                deltaY * deltaY
              );


            /*
               Los objetos cercanos son absorbidos primero.

               Los objetos lejanos tienen un retraso
               ligeramente mayor.
            */

            const delay =
              Math.min(
                distance / 1600,
                0.65
              );


            /* ==============================================
               ÁNGULO DE CAÍDA
               ============================================== */

            const angle =
              Math.atan2(
                deltaY,
                deltaX
              ) *
              (180 / Math.PI);


            /* ==============================================
               AÑADIR CLASE DE ANIMACIÓN
               ============================================== */

            element.classList.add(
              "spaghettify-element"
            );


            element.style.transitionDelay =
              delay + "s";


            /*
               El origen se mantiene en el centro
               del objeto.
            */

            element.style.transformOrigin =
              "center center";


            /* ==============================================
               PEQUEÑA VARIACIÓN SEGÚN DISTANCIA
               ==============================================

               Los elementos lejanos se estiran más.

               Esto evita que toda la página tenga
               exactamente la misma deformación.
            */

            const stretch =
              Math.min(
                4 +
                distance / 250,
                8
              );


            /*
               Compresión transversal extrema.
            */

            const compression =
              0.015;


            /* ==============================================
               EJECUTAR LA TRANSFORMACIÓN
               ============================================== */

            requestAnimationFrame(
              function () {

                requestAnimationFrame(
                  function () {

                    element.style.transform =
                      `
                      translate(
                        ${deltaX}px,
                        ${deltaY}px
                      )
                      rotate(
                        ${angle + 90}deg
                      )
                      scaleX(
                        ${compression}
                      )
                      scaleY(
                        ${stretch}
                      )
                      `;


                    element.style.filter =
                      `
                      blur(5px)
                      brightness(0.20)
                      `;


                    element.style.opacity =
                      "0";

                  }
                );

              }
            );

          }
        );


        /* ==================================================
           CRECIMIENTO FINAL DEL AGUJERO NEGRO
           ==================================================

           Después de que la página comienza a caer,
           el horizonte crece hasta cubrir la pantalla.
        ================================================== */

        setTimeout(
          function () {

            document.body.classList.add(
              "black-hole-final"
            );

          },
          1750
        );


        /* ==================================================
           REDIRECCIÓN
           ==================================================

           Esperamos a que termine la animación
           antes de abrir la publicación.
        ================================================== */

        setTimeout(
          function () {

            window.location.href =
              targetURL;

          },
          2800
        );


      }
    );

  });

});
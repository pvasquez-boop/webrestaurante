// ===============================
// SISTEMA DE OPINIONES
// ===============================


function agregarComentario(){

    let nombre = document.getElementById("nombre").value.trim();

    let comentario = document.getElementById("comentario").value.trim();


    if(nombre === "" || comentario === ""){

        alert("Por favor completa todos los campos");

        return;

    }



    let opinion = {

        nombre: nombre,

        comentario: comentario

    };



    let opiniones = 
    JSON.parse(localStorage.getItem("opiniones")) || [];


    opiniones.push(opinion);



    localStorage.setItem(
        "opiniones",
        JSON.stringify(opiniones)
    );



    mostrarOpiniones();



    document.getElementById("nombre").value="";

    document.getElementById("comentario").value="";

}





function mostrarOpiniones(){


    let lista = document.getElementById("listaComentarios");


    lista.innerHTML="";



    let opiniones =
    JSON.parse(localStorage.getItem("opiniones")) || [];



    opiniones.forEach(opinion => {


        let nuevaOpinion = document.createElement("div");


        nuevaOpinion.className="comentario";



        nuevaOpinion.innerHTML=`

        <h3>👤 ${opinion.nombre}</h3>

        <p>${opinion.comentario}</p>

        ⭐⭐⭐⭐⭐

        `;



        lista.appendChild(nuevaOpinion);


    });



}



// Cargar opiniones al iniciar

window.onload=function(){

    mostrarOpiniones();

};







// ===============================
// CALIFICACIONES
// ===============================


function calificar(comida){


    let estrellas = prompt(
        "Califica " + comida + " del 1 al 5 ⭐"
    );



    if(estrellas >=1 && estrellas <=5){


        alert(
        "Gracias por calificar " +
        comida +
        " con " +
        estrellas +
        " estrellas ⭐"
        );


    }


    else{


        alert(
        "Ingresa un número entre 1 y 5"
        );


    }


}







// ===============================
// CHAT DE ATENCIÓN
// ===============================


function enviarMensaje(){



    let entrada =
    document.getElementById("mensajeUsuario");



    let texto =
    entrada.value.toLowerCase().trim();



    if(texto===""){

        return;

    }




    let mensajes =
    document.getElementById("mensajes");





    mensajes.innerHTML += `

    <p>
    👤 Tú: ${entrada.value}
    </p>

    `;



    let respuesta="";




    if(texto.includes("hola")){


        respuesta =
        "Hola 👋 Bienvenido a Delicia Restaurant";

    }



    else if(texto.includes("horario")){


        respuesta =
        "Nuestro horario es de lunes a domingo de 10:00 a 22:00 ⏰";

    }



    else if(
        texto.includes("direccion") ||
        texto.includes("ubicacion")
    ){


        respuesta =
        "Estamos ubicados en la Calle Principal 📍";

    }



    else if(texto.includes("reserva")){


        respuesta =
        "Puedes reservar llamando al 0993939323 📞";

    }



    else if(texto.includes("precio")){


        respuesta =
        "Nuestros platos tienen precios desde $5 hasta $15 🍔";

    }



    else if(texto.includes("menu")){


        respuesta =
        "Tenemos pizza, hamburguesas y pasta 🍕🍔🍝";

    }



    else{


        respuesta =
        "No entendí 😅. Pregunta por horarios, menú, precios o reservas.";

    }






    setTimeout(()=>{


        mensajes.innerHTML += `

        <p>
        🤖 Bot: ${respuesta}
        </p>

        `;



        mensajes.scrollTop =
        mensajes.scrollHeight;



    },700);




    entrada.value="";

}
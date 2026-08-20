function atualizar() {
    const horario = new Date();

    // Data
    document.getElementById("data").innerHTML =
        "Data: " + horario.toLocaleDateString("pt-BR", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });

    // Hora
    document.getElementById("hora").innerHTML =
        "Hora: " + horario.toLocaleTimeString("pt-BR");

    // Dia da semana
    const diaSemana = horario.toLocaleDateString("pt-BR", {
        weekday: "long"
    });

    // Primeira letra maiúscula
    const diaFormatado =
        diaSemana.charAt(0).toUpperCase() + diaSemana.slice(1);

    document.getElementById("dia").innerHTML = diaFormatado;

    // Saudação
    const hora = horario.getHours();

    if (hora < 12) {
        document.getElementById("saudacao").innerHTML = "Bom dia!";
    } else if (hora < 18) {
        document.getElementById("saudacao").innerHTML = "Boa tarde!";
    } else {
        document.getElementById("saudacao").innerHTML = "Boa noite!";
    }
}

// Atualiza imediatamente
atualizar();

// Atualiza a cada 1 segundo
setInterval(atualizar, 1000);


// ====================
// CÂMERA
// ====================

let streamcamera;

async function abrircamera() {
    try {
        streamcamera = await navigator.mediaDevices.getUserMedia({
            video: true
        });

        const camera = document.getElementById("camera");

        camera.srcObject = streamcamera;
        camera.play();

    } catch (erro) {
        alert("Autorize o acesso à sua câmera.");
        console.log(erro);
    }
}


// Fechar câmera
function fecharcamera() {

    if (streamcamera) {

        streamcamera.getTracks().forEach(function(track) {
            track.stop();
        });

        document.getElementById("camera").srcObject = null;

        streamcamera = null;
    }
}


// ====================
// FOTOGRAFIA
// ====================

function capturarfoto() {

    const imagem = document.getElementById("camera");
    const canvas = document.getElementById("foto");

    const contexto = canvas.getContext("2d");

    contexto.drawImage(
        imagem,
        0,
        0,
        canvas.width,
        canvas.height
    );
}
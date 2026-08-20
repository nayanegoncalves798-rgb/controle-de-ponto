const abrirCamera = document.getElementById("abrirCamera");
const cameraArea = document.getElementById("cameraArea");
const camera = document.getElementById("camera");
const registrar = document.getElementById("registrar");

const canvas = document.getElementById("canvas");

const registro = document.getElementById("registro");
const fotoRegistro = document.getElementById("fotoRegistro");

const diaSemana = document.getElementById("diaSemana");
const data = document.getElementById("data");
const horario = document.getElementById("horario");

const status = document.getElementById("status");

let stream = null;


// Abrir câmera
abrirCamera.addEventListener("click", async () => {

    try {

        stream = await navigator.mediaDevices.getUserMedia({
            video: true
        });

        camera.srcObject = stream;

        cameraArea.style.display = "block";

        abrirCamera.style.display = "none";

        status.textContent = "Posicione-se na câmera e clique em Registrar.";

    } catch (erro) {

        console.error(erro);

        status.textContent =
            "Não foi possível acessar a câmera. Verifique a permissão.";

    }

});


// Registrar ponto
registrar.addEventListener("click", () => {

    const agora = new Date();

    // Capturar imagem da câmera
    canvas.width = camera.videoWidth;
    canvas.height = camera.videoHeight;

    const contexto = canvas.getContext("2d");

    contexto.drawImage(
        camera,
        0,
        0,
        canvas.width,
        canvas.height
    );

    // Transformar imagem em arquivo/base64
    const foto = canvas.toDataURL("image/png");

    fotoRegistro.src = foto;


    // Dia da semana
    const dia = agora.toLocaleDateString("pt-BR", {
        weekday: "long"
    });

    // Data
    const dataAtual = agora.toLocaleDateString("pt-BR");

    // Horário
    const horaAtual = agora.toLocaleTimeString("pt-BR");


    // Mostrar informações
    diaSemana.textContent =
        "📆 Dia da semana: " + dia;

    data.textContent =
        "📅 Data: " + dataAtual;

    horario.textContent =
        "🕐 Horário: " + horaAtual;


    // Mostrar registro
    registro.style.display = "block";

    status.textContent =
        "Ponto registrado com sucesso!";


    // Desligar câmera
    if (stream) {

        stream.getTracks().forEach(track => {
            track.stop();
        });

    }

    cameraArea.style.display = "none";

});
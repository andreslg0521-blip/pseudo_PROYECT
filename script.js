// JavaScript solo para lo que no se puede hacer con HTML y CSS

// Botones
function pantallaCompleta() {
    document.getElementById("full").requestFullscreen();
}

function abrirVentana() {
    document.getElementById("modal").showModal();
}

function miniVentana() {
    let video = document.getElementById("vpip");
    video.muted = true;
    video.play();
    video.requestPictureInPicture();
}

function probarTransicion() {
    document.startViewTransition(function () {
        document.body.classList.toggle("cambio");
    });
}

// Casilla a medias (:indeterminate)
let casilla = document.getElementById("indet");
if (casilla) {
    casilla.indeterminate = true;
}

// Resaltar una palabra (::highlight)
let parrafo = document.getElementById("resaltar");
if (parrafo) {
    let rango = new Range();
    let inicio = parrafo.textContent.indexOf("JavaScript");
    rango.setStart(parrafo.firstChild, inicio);
    rango.setEnd(parrafo.firstChild, inicio + 10);
    CSS.highlights.set("buscar", new Highlight(rango));
}

// Subtítulos del video (::cue, :past y :future)
let videos = document.querySelectorAll(".con-subtitulos");
videos.forEach(function (video) {
    let pista = video.addTextTrack("subtitles", "Español", "es");
    pista.mode = "showing";
    pista.addCue(new VTTCue(0, 8, "Hola <00:00:02.000>esto es <00:00:04.000>un subtítulo"));
});

// Etiquetas propias (:defined y :state)
customElements.define("mi-saludo", class extends HTMLElement {});

customElements.define("mi-estado", class extends HTMLElement {
    constructor() {
        super();
        let interno = this.attachInternals();
        this.onclick = function () {
            interno.states.add("activo");
        };
    }
});

let numeroSecreto = 0;
let intentos = 0;
console.log(numeroSecreto);
function VerificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
   
    console.log(numeroDeUsuario);
    console.log(numeroSecreto);
    
    if (numeroSecreto === numeroDeUsuario) {
        textoDeDocumento('p',`¡Acertaste el número! en ${intentos} ${(intentos === 1) ? 'vez' : 'veces'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else{
        if (numeroDeUsuario > numeroSecreto){
            textoDeDocumento('p','El numero secreto es menor');
        }else {
            textoDeDocumento ('p','El número secreto es mayor');
        }
    }
    intentos++;
    limpiarCaja ();

    return;
}

function limpiarCaja() {
    document.querySelector('#valorUsuario').value = '';
}
 
function textoDeDocumento(elemento,texto){
    let titulo = document.querySelector(elemento);
    titulo.innerHTML = texto;
    return;
}

function generarNumeroSecreto() {
    return Math.floor(Math.random()*10)+1;
}

function condicionesIniciales() {
    textoDeDocumento('h1','Juego del número secreto');
    textoDeDocumento('p','Introduce un número del 1 al 10');
    intentos = 1;
    numeroSecreto = generarNumeroSecreto();
}

function reiniciarJuego () {
    limpiarCaja();
    condicionesIniciales();
    document.querySelector('#reiniciar').setAttribute('disabled' , 'true');
}

condicionesIniciales();
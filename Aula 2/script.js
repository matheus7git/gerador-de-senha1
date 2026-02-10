// captura de elementos do DOM
// campo onde sera gerado a senha
const inputEL = document.querySelector("#password");
// Indicador de segurança senha
const indicatorBarEl = document.querySelector("#indicatorBar");
// Tamanho da senha (slider)
const passwordLengthEl = document.querySelector("#password-length")
// Checkboxes
const uppercaseCheckEl = document.querySelector("#uppercaseCheck");
const numberCheckEl = document.querySelector("#numberCheck");
const symbolCheckEl = document.querySelector("#symbolCheck");

// Variavel de estado:
let passwordLength = 16;

// Função responsável por calcular a "força" da senha:
function calculateQuality(){
    const percent = Math.round(
        (passwordLength / 64) * 25 + //Peso do tamanho da senha
            (uppercaseCheckEl.checked ? 15 : 0)  +//Peso de maiúsculas
            (numberCheckEl.checked ? 25 : 0) + //Peso de números 
            (symbolCheckEl.checked ? 35 : 0), //Peso de simbolos
    );
    // Definir largura do indicador proporcional a força da senha
    indicatorBarEl.style.width = `${percent}%`;
    //  Classsificação visual por nivel de segurança
    if (percent > 69) {
        // Senha forte
        indicatorBarEl.classList.remove("critical");
        indicatorBarEl.classList.remove("warning");
        indicatorBarEl.classList.add("safe");
    } else if (percent > 50) {
        //senha media 
        indicatorBarEl.classList.remove("critical");
        indicatorBarEl.classList.add("warning");
        indicatorBarEl.classList.remove("safe");
    } else {
        //senha fraca
        indicatorBarEl.classList.add("critical");
        indicatorBarEl.classList.remove("warning");
        indicatorBarEl.classList.remove("safe");
    }

    // Quando atingir 100%, marcar como completa
    if (percent >=100) {
        indicatorBarEl.classList.add("completed");
    } else {
        indicatorBarEl.classList.remove("completed");
    }
}

function generatePassword() {
    // Conjunto base de caracteres
    let chars = "abcdefghijklmnopqrstuvwxyz"; // letras minúsculas
    const uppercaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"; // letras minúsculas
    const numberChars = "1234567890"; // números
    const symbolChars = "!@#$%^&*"; // símbolos

    // Quando o checkbox estiver marcado, irá adicionar ao conjunto:
    if (uppercaseCheckEl.checked){
        chars +=uppercaseChars;
    }
    if (numberCheckEl.checked){
        chars +=numberChars;
    }
    if (symbolCheckEl.checked){
        chars +=symbolChars;
    }

    // Variável onde irá armazenar a senha final:
    let password = "";

    // Loop que gera cada caracter da senha:
    for(let i = 0; i < passwordLength; i++) {
        // Gera um numero aleatorio do conjunto de caracteres:
        const randomNumber = Math.floor(Math.random() * chars.length);

        // Pega 1 caractere aleatório da string:
        password += chars.substring(randomNumber, randomNumber + 1);
    }

    // Exibe a senha no input:
    inputEL.value = password;

    // Exibe o indicador de força:
    calculateQuality();

    // ajusta tamanho da fonte
    calculateFontSize();
}

// Evento do slider tamanho da senha:
passwordLengthEl.addEventListener("input", function (){
    // Atualizar o valor da variavel global:
    passwordLength = passwordLengthEl.value;

    document.querySelector("#passwordLengthText").innerHTML = passwordLength;
    generatePassword();
});

function copy() {
    navigator.clipboard.writeText(inputEL.value);
}


function calculateFontSize() {
    // se senha muito SVGLinearGradientElement, então fonte pequena
    if(passwordLength > 45) {
        inputEL.classList.remove("font-small");
        inputEL.classList.remove("font-mid");
        inputEL.classList.add("font-big");
    } else if (passwordLength > 32) {
        inputEL.classList.remove("font-small");
        inputEL.classList.add("font-mid");
        inputEL.classList.remove("font-big");
    } else if(passwordLength > 22) {
        inputEL.classList.add("font-small");
        inputEL.classList.remove("font-mid");
        inputEL.classList.remove("font-big");
    }
    else {
        inputEL.classList.remove("font-small");
        inputEL.classList.remove("font-mid");
        inputEL.classList.remove("font-big");
    }
}

// Eventos do checkboxes:
uppercaseCheckEl.addEventListener("click", generatePassword);
symbolCheckEl.addEventListener("click", generatePassword);
numberCheckEl.addEventListener("click", generatePassword);

// Evento copiar:
document.querySelector("#copy-1").addEventListener("click", copy);
document.querySelector("#copy-2").addEventListener("click", copy);

// Evento atualizar senha:
document.querySelector("#renew").addEventListener("click", generatePassword);

generatePassword();


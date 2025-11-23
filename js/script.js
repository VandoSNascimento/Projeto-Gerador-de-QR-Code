// Selecionando elementos do DOM
const container = document.querySelector('.container'); // Container principal
const qrCodeBtn = document.querySelector('#qr-form button'); // Botão de gerar QR Code
 const qrCodeInput = document.querySelector('#qr-form input'); // Campo de entrada de texto
 const qrCodeImg = document.querySelector('#qr-code img'); // Imagem do QR Code
// Função para gerar o QR Code
//Eventos


function generateQRCode() {
const qrCodeImputValue = qrCodeInput.value; // Obtém o valor do campo de entrada
if(!qrCodeImputValue) return; // Se o campo estiver vazio, retorna
 qrCodeBtn.innerText = 'Gerando QR Code...'; // Altera o texto do botão para indicar que o QR Code está sendo gerado

// URL da API para gerar o QR Code
 qrCodeImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${qrCodeImputValue}`;
// Adiciona um evento de load à imagem do QR Code

 qrCodeImg.addEventListener("load", () => {
    container.classList.add('active');
    qrCodeBtn.innerText = 'Código criado!...'; 
 }) // Adiciona a classe 'active' ao container para mostrar o QR Code
}

// Adiciona um evento de clique ao botão para gerar o QR Code
qrCodeBtn.addEventListener('click', () => {
    generateQRCode();

})

// Permitir gerar o QR Code ao pressionar a tecla Enter
qrCodeInput.addEventListener('keydown', (e) => {
    if(e.code === "Enter"){
        generateQRCode();
    }
})
//Limpar àrea QR Code
qrCodeInput.addEventListener('keyup', () => {

    if(!qrCodeInput.value){
        container.classList.remove('active');
        qrCodeBtn.innerText = 'Gerar QR Code';
    }
})

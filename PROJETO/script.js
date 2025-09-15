let tentativasErradas = 0;
const senhaCorreta = "Eloah@1209";  // Senha única disponível

document.getElementById('formCadastro').addEventListener('submit', function (e) {
  e.preventDefault();

  const nome = document.getElementById('nome').value.trim();
  const email = document.getElementById('email').value.trim();
  const senha = document.getElementById('senha').value.trim();

  // Verifica se todos os campos estão preenchidos
  if (!nome || !email || !senha) {
    alert('Por favor, preencha todos os campos.');
    return;
  }

  // Validação da senha (única senha disponível)
  if (senha !== senhaCorreta) {
    // Incrementa o contador de tentativas
    tentativasErradas++;

    // Se já houver 3 tentativas erradas, abre o popup de recuperação de senha
    if (tentativasErradas >= 3) {
      document.getElementById('overlayResetSenha').classList.remove('hidden');
    }

    // Mostra o popup de erro de senha
    document.getElementById('overlayErro').classList.remove('hidden');
    return;
  }

  // Senha correta, mostra o popup de sucesso
  document.getElementById('overlaySucesso').classList.remove('hidden');

  // Reseta o formulário
  this.reset();
});

// Botão Fechar do popup de sucesso → redireciona para tickets.html (base para transferencia ao clicar em um botão, pode ser usado reddirecionamentos )
document.getElementById('fecharSucesso').addEventListener('click', function () {
  window.location.href = "tickets.html";
});

// Botão Fechar do popup de erro → apenas fecha o aviso
document.getElementById('fecharErro').addEventListener('click', function () {
  document.getElementById('overlayErro').classList.add('hidden');
});

// Lógica para o envio do código de segurança no popup de recuperação de senha
document.getElementById('enviarCodigo').addEventListener('click', function () {
  const email = document.getElementById('resetEmail').value.trim();
  const telefone = document.getElementById('resetTelefone').value.trim();

  // Valida email e telefone
  if (!email || !telefone) {
    alert('Por favor, preencha todos os campos para enviar o código.');
    return;
  }

  // Simulação de envio de código de segurança
  alert('Código de segurança enviado para o seu email e telefone.');
  document.getElementById('overlayResetSenha').classList.add('hidden');
});

// Fechar popup de reset de senha
document.getElementById('fecharResetSenha').addEventListener('click', function () {
  document.getElementById('overlayResetSenha').classList.add('hidden');
});

// Abrir seção de tickets
document.getElementById('btnAbrirTicket').addEventListener('click', function () {
  document.getElementById('overlayTicket').classList.remove('hidden');
  
  //base de hora definada ao clicar  
  const agora = new Date();
  const horaLocal = new Date(agora.getTime() - agora.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
  document.getElementById('horaAbertura').value = horaLocal;
});
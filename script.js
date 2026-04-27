const ano = document.getElementById('ano');
const form = document.getElementById('orcamentoForm');
const feedback = document.getElementById('feedback');

ano.textContent = new Date().getFullYear();

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const nome = form.nome.value.trim();
  const telefone = form.telefone.value.trim();
  const mensagem = form.mensagem.value.trim();

  if (!nome || !telefone || !mensagem) {
    feedback.textContent = 'Preencha todos os campos para continuar.';
    return;
  }

  feedback.textContent = `Obrigado, ${nome}! Em breve entraremos em contato pelo ${telefone}.`;
  form.reset();
});

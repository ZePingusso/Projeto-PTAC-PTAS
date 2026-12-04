const URL_BASE = 'http://localhost:3000/api/v2/peoples'

function converterUsuario(pessoa) {
  return {
    id: pessoa.id,
    nome: pessoa.name || '',
    email: pessoa.email || '',
    cpf: pessoa.cpf || '',
    cargo: pessoa.category === 'student' ? 'Aluno' : 'Professor',
    disciplina: pessoa.discipline || '',
    senha: ''
  };
}

function converterPessoa(usuario) {
  return {
    name: usuario.nome,
    email: usuario.email,
    cpf: usuario.cpf,
    category: usuario.cargo === 'Aluno' ? 'student' : 'teacher',
    ...(usuario.cargo === 'Professor' && {
      discipline: usuario.disciplina
    })
  };
}

function extrairLista(dados) {
  if (Array.isArray(dados)) {
    return dados;
  }

  if (Array.isArray(dados.data)) {
    return dados.data;
  }

  return [];
}

function extrairPessoa(dados) {
  return dados.data || dados;
}

async function verificarResposta(resp) {
  const dados = await resp.json();

  console.log('Status:', resp.status);
  console.log('Resposta do backend:', dados);

  if (!resp.ok) {
    throw new Error(
      dados.detalhe ||
      dados.titulo ||
      dados.erro ||
      `HTTP ${resp.status}`
    );
  }

  return dados;
}

export async function getUsuarios(signal) {
  const resp = await fetch(URL_BASE, { signal });
  const dados = await verificarResposta(resp);

  return extrairLista(dados).map(converterUsuario);
}

export async function postUsuario(novoUsuario) {
  const resp = await fetch(URL_BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(converterPessoa(novoUsuario))
  });

  const dados = await verificarResposta(resp);

  return converterUsuario(extrairPessoa(dados));
}

export async function putUsuario(id, dadosAtualizados) {
  const resp = await fetch(`${URL_BASE}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(converterPessoa(dadosAtualizados))
  });

  const dados = await verificarResposta(resp);

  return converterUsuario(extrairPessoa(dados));
}

export async function deleteUsuario(id) {
  const resp = await fetch(`${URL_BASE}/${id}`, {
    method: 'DELETE'
  });

  await verificarResposta(resp);
}

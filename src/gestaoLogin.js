const usuarios = [
  { nome: 'Ana Silva', login: 'ana123', senha: '123' },
  { nome: 'Joao Paulo', login: 'joao_dev', senha: 'abc' },
  { nome: 'Carla Dias', login: 'carla99', senha: '789' }
]

export function realizarLogin(loginInformado, senhaInformada) {
  let logado = false;

  usuarios.forEach(usuario => {
    if (usuario.login === loginInformado && usuario.senha === senhaInformada) {
      logado = true;
    }
  });

  if (logado) {
    return "Logado com sucesso.";
  } else {
    return "Usuário não encontrado.";
  }
}


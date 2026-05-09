import { realizarLogin } from '../src/gestaoLogin.js';
import assert from 'node:assert';

describe('Testes Funções de Gestão de Usuários', function() {
    
    it('Validar que o login é realizado com sucesso ao informar dados corretos', function() {
        // Arrange
        const loginValido = 'joao_dev';
        const senhaValida = 'abc';
        const mensagemEsperada = 'Logado com sucesso.';

        // Act
        const retornoDaFuncao = realizarLogin(loginValido, senhaValida);

        // Assert
        assert.equal(retornoDaFuncao, mensagemEsperada);
    });

    it('Validar que uma mensagem de erro é retornada para senha incorreta', function() {
        // Arrange
        const loginValido = 'ana123';
        const senhaErrada = 'senha_errada_999';
        const mensagemEsperada = 'Usuário não encontrado.';

        // Act
        const retornoDaFuncao = realizarLogin(loginValido, senhaErrada);

        // Assert
        assert.equal(retornoDaFuncao, mensagemEsperada);
    });

    it('Validar que uma mensagem de erro é retornada para usuário inexistente', function() {
        // Arrange
        const loginInexistente = 'hacker_xyz';
        const senhaQualquer = '123456';
        const mensagemEsperada = 'Usuário não encontrado.';

        // Act
        const retornoDaFuncao = realizarLogin(loginInexistente, senhaQualquer);

        // Assert
        assert.equal(retornoDaFuncao, mensagemEsperada);
    });

    it('Validar que o sistema é Case Sensitive (Maiúsculas e Minúsculas importam)', function() {
        // Arrange
        const loginDiferente = 'ANA123'; // Original é ana123
        const senhaCorreta = '123';
        const mensagemEsperada = 'Usuário não encontrado.';

        // Act
        const retornoDaFuncao = realizarLogin(loginDiferente, senhaCorreta);

        // Assert
        assert.equal(retornoDaFuncao, mensagemEsperada);
    });
});
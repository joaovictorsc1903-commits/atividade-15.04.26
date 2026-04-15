// Remove pontos, traços e espaços
function sanitizarCPF(cpf) {
    return cpf.replace(/[.\-\s]/g, "");
}

// Validação de CPF
function validarCPF(cpf) {
    cpf = sanitizarCPF(cpf);

    if (cpf.length !== 11 || /^(\d)\1+$/.test(cpf)) {
        return false;
    }

    const numeros = cpf.split("").map(Number);

    // Primeiro dígito verificador
    const soma1 = numeros
        .slice(0, 9)
        .reduce((acc, num, i) => acc + num * (10 - i), 0);

    const digito1 = (soma1 * 10) % 11 % 10;

    // Segundo dígito verificador
    const soma2 = numeros
        .slice(0, 10)
        .reduce((acc, num, i) => acc + num * (11 - i), 0);

    const digito2 = (soma2 * 10) % 11 % 10;

    return digito1 === numeros[9] && digito2 === numeros[10];
}

// Verifica se é maior de 18 anos
function validarMaioridade(dataNascimento) {
    const hoje = new Date();
    const nascimento = new Date(dataNascimento);

    let idade = hoje.getFullYear() - nascimento.getFullYear();
    const mes = hoje.getMonth() - nascimento.getMonth();

    if (mes < 0 || (mes === 0 && hoje.getDate() < nascimento.getDate())) {
        idade--;
    }

    return idade >= 18;
}

// Validação de força da senha
function validarSenha(senha) {
    const temNumero = /\d/.test(senha);
    const temEspecial = /[!@#$%^&*(),.?":{}|<>]/.test(senha);

    return senha.length >= 8 && temNumero && temEspecial;
}
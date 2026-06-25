
function resolverAritmetica() {
    const a = 18, b = 9;
    return {
        soma: a + b,
        subtracao: a - b,
        divisao: a / b,
        multiplicacao: a * b,
        resto: a % 3,
        potencia: a ** b,
        raiz: Math.sqrt(64)
    };
}
module.exports = resolverAritmetica;
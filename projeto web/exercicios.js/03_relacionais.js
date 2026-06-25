function resolverRelacionais() {
    const x = 10, y = 20;
    return {
        maior: x > y,
        menor: x < y,
        maiorIgual: x >= 10,
        menorIgual: y <= 20,
        igual: x == "10",
        diferente: x != y
    };
}
module.exports = resolverRelacionais;
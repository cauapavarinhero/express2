function resolverCondicionais() {
    const nota = 7;
    let resultado = "";

    //Ternário
    const situacao = nota >= 6 ? "Aprovado" : "Reprovado";

    //If simples
    if (nota === 10) console.log("Perfeito");

    //If tradicional / Composto
    if (nota >= 9) {
        resultado = "Excelente";
    } else if (nota >= 7) {
        resultado = "Bom";
    } else {
        resultado = "Precisa melhorar";
    }

    //Switch
    let dia;
    switch (new Date().getDay()) {
        case 0: dia = "Domingo"; break;
        default: dia = "Dia de semana";
    }

    return { situacao, resultado, dia };
}
module.exports = resolverCondicionais;

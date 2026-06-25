
function resolverVetores() {
    let frutas = ["Maçã", "Banana"];
    
    frutas.push("Laranja");
    const removido = frutas.pop(); 
    const busca = frutas.indexOf("Banana");
    
    const numeros = [10, 20, 30];
    const acumulacao = numeros.reduce((total, n) => total + n, 0); 

    return { frutas, busca, acumulacao, removido };
}
module.exports = resolverVetores;
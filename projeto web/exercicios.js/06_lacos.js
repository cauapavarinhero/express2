function resolverLacos() {
    let lista = [1, 2, 3];
    let rWhile = [], rDoWhile = [], rFor = [];

    let i = 0;
    while(i < 2) { rWhile.push(i); i++; }

    let j = 0;
    do { rDoWhile.push(j); j++; } while(j < 2);

    for(let k=0; k<2; k++) { rFor.push(k); }

    const rForEach = [];
    lista.forEach(item => rForEach.push(item * 10));

    const rMap = lista.map(item => item * 2);

    return { rWhile, rDoWhile, rFor, rForEach, rMap };
}
module.exports = resolverLacos;
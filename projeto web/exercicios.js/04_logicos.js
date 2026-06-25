function resolverLogicos() {
    const v = true, f = false;
    return {
        e:v && f,
        ou:v || f,
        not: !v
    };
}
module.exports = resolverLogicos;
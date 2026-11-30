   var database = require("../database/config");

function buscarVotos() {

    var instrucaoSql = `
        SELECT times.nome AS nome,
       COUNT(votos.id) AS qtd_votos
FROM votos
INNER JOIN times ON votos.fk_time = times.id
GROUP BY times.id, times.nome
ORDER BY qtd_votos DESC;
    `;
    
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

function buscarVotosEmTempoReal() {

    var instrucaoSql = `
       SELECT times.nome AS nome,
       COUNT(votos.id) AS qtd_votos
FROM votos
INNER JOIN times ON votos.fk_time = times.id
GROUP BY times.id, times.nome
ORDER BY qtd_votos DESC;
    `;

    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

module.exports = {
    buscarVotos,
    buscarVotosEmTempoReal
}
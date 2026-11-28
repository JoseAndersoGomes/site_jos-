   var database = require("../database/config");

function buscarVotos() {

    var instrucaoSql = `
        SELECT 
            times.nome as nome, 
            COUNT(times.nome) AS qtd_votos
        FROM votos
        INNER JOIN times
        ON votos.fk_time = times.id
        GROUP BY times.nome
;
    `;
    
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

// Em uma votação, você geralmente não precisa de uma função separada para tempo real
// que traz "LIMIT 1". Você pode simplesmente chamar a mesma função de buscarVotos 
// de tempos em tempos para atualizar o placar completo!
function buscarVotosEmTempoReal() {

    var instrucaoSql = `
        SELECT 
            times.nome as nome, 
            COUNT(times.nome) AS qtd_votos
        FROM votos
        INNER JOIN times
        ON votos.fk_time = times.id
        GROUP BY times.nome
;
    `;

    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

module.exports = {
    buscarVotos,
    buscarVotosEmTempoReal
}
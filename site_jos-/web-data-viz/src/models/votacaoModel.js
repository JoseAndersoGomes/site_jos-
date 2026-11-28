var database = require("../database/config");

function registrarVoto(fk_time,fk_usuario) {
    var instrucaoSql = `
        INSERT INTO votos (fk_time,fk_usuario) VALUES ('${fk_time}', '${fk_usuario}');
    `;

    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}


module.exports = {
    registrarVoto
};

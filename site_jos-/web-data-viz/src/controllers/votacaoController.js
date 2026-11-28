var votacaoModel = require("../models/votacaoModel");

var timesPermitidos = [
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8"
];

function votar(req, res) {
 var time = req.body.timeServer;
 var pessoa = req.body.pessoaServer;
      if (time == undefined || time == "") {
        res.status(400).json({ erro: "Escolha um time para votar." });
    } else if (timesPermitidos.indexOf(time) == -1) {
        res.status(400).json({ erro: "Time inválido." });
    } else {
votacaoModel.registrarVoto(time, pessoa)
            .then(function (resultado) {
                res.status(201).json({
                    mensagem: "Voto registrado com sucesso!",
                    resultado: resultado
                });
            })
            .catch(function (erro) {
                console.log(erro);
                console.log("Houve um erro ao registrar o voto: ", erro.sqlMessage);
                res.status(500).json({ erro: "Erro ao registrar o voto." });
            });
    }
}

module.exports = {
    votar
};

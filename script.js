let doadores = [];

document.getElementById("formulario").addEventListener("submit", function(e) {
    e.preventDefault();

    let nome = document.getElementById("nome").value;
    let email = document.getElementById("email").value;
    let idade = document.getElementById("idade").value;
    let peso = document.getElementById("peso").value;
    let tipo = document.getElementById("tipoSanguineo").value;
    let telefone = document.getElementById("telefone").value;
    let cidade = document.getElementById("cidade").value;
    let estado = document.getElementById("estado").value;

    // validação simples
    if (!nome || !email || !idade || !peso || !tipo || !telefone || !cidade || !estado) {
        alert("Preencha tudo!");
        return;
    }

    if (idade < 16) {
        alert("Idade mínima é 16");
        return;
    }

    if (peso < 50) {
        alert("Peso mínimo é 50kg");
        return;
    }

    let doador = {
        nome,
        email,
        idade,
        peso,
        tipoSanguineo: tipo,
        telefone,
        cidade,
        estado
    };

    doadores.push(doador);

    console.log(doadores);

    document.getElementById("resultado").innerHTML =
        "<p>Cadastrado com sucesso!</p>";

    document.getElementById("formulario").reset();
});
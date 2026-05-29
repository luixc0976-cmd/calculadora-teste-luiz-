function calcular(operacao){

    let n1 = parseFloat(document.getElementById("n1").value);
    let n2 = parseFloat(document.getElementById("n2").value);

    let resultado;

    if(isNaN(n1) || isNaN(n2)){
        document.getElementById("mensagem").innerHTML =
        "⚠️ Digite números válidos!";
        return;
    }

    switch(operacao){

        case "+":
            resultado = n1 + n2;
        break;

        case "-":
            resultado = n1 - n2;
        break;

        case "*":
            resultado = n1 * n2;
        break;

        case "/":

            if(n2 == 0){
                document.getElementById("mensagem").innerHTML =
                "💪 Você consegue! Não divida por zero.";
                return;
            }

            resultado = n1 / n2;

        break;
    }

    document.getElementById("resultado").innerHTML =
    "Resultado: " + resultado;

    let mensagens = [

        "🎉 Parabéns! Você mandou bem!",

        "🚀 Excelente cálculo!",

        "👏 Muito bom! Continue assim!",

        "💪 Mesmo errando você aprende!",

        "🌟 Nunca desista, você consegue!",

        "🔥 Cada tentativa te deixa melhor!"
    ];

    let aleatoria =
    mensagens[Math.floor(Math.random() * mensagens.length)];

    document.getElementById("mensagem").innerHTML =
    aleatoria;
}
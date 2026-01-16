function calcular (){
    
    let litros = Number(document.getElementById("litros"). value )

let descontoPorcentagem;
let mensagemDesconto
if(litros <=20){
    descontoPorcentagem = 0.03
    mensagemDesconto= "Desconto de 3% aplicado"
} else {
    descontoPorcentagem = 0.06
    mensagemDesconto = "Desconto de 6% aplicado"
}

let combustivel = document.querySelector('input[name="combustivel"]:checked')

if(!combustivel) {
return;
}
let precoPorLitro
if(combustivel.value === "alcool"){
    precoPorLitro = 4.90
}
else {
    precoPorLitro = 6.80
}

let valorTotal = litros * precoPorLitro;
valorDeDesconto = valorTotal * descontoPorcentagem
precoFinal = valorTotal - valorDeDesconto


document.getElementById("resultado").innerHTML=`Valor final:R$ ${precoFinal.toFixed(2)} <br> ${mensagemDesconto}`
function limparResultado () 
{
    document.getElementById("resultado").innerText="Valor R$ 0,00"
}}

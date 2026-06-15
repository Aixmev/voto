let idade = prompt ("Digite sua idade: ")

function voto(){
    if(idade < 18 && idade > 70 ){
        alert("Seu voto é facultativo.")
    } else {
        alert("Seu voto não é facultativo.")
    }
}
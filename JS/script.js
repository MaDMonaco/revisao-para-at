function Multiplos(){
    M = parseInt(document.getElementById('M').value);
    N = parseInt(document.getElementById('N').value);
    V = 0
    Resp = ""
    for (C=1;C<=N;C++){
        if (C%M === 0){
            Resp += `, ${C}`
            V++
        }
    }
    document.getElementById('RMultiplos').innerHTML = `Há ${V} múltiplos de ${M} entre 1 e ${N}. <br> Estes são${Resp}`;
}

function Intervalo(){
    I = parseInt(document.getElementById('I').value);
    F = parseInt(document.getElementById('F').value);
    P = parseInt(document.getElementById('P').value);
    Resp = ""
    for (C=I;C<=F;C+=P){
        Resp += `${C} `
    }
    document.getElementById('RIntervalo').innerHTML = Resp
}

function Divisores(){
    D = parseInt(document.getElementById('D').value);
    C = 1
    Resp = ""
    while (C<=D){
        if(D%C === 0){
            Resp += `${C} `
        }
        C++
    }
    document.getElementById('RDivisores').innerHTML = `Os divisores de ${D} são: <br> ${Resp}`
}
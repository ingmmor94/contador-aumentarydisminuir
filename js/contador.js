let botonaumentar = document.querySelector('#boton1');
botonaumentar.addEventListener('click', aumentar);


function aumentar (){
    let contador = document.getElementById('contador');
    let contador1 =parseInt(contador.textContent);
    contador.textContent = contador1+1


    let segundos = 0;
    let minutos = 0;
    let horas = 0;
    let intervalo = null;
    let enMarcha = false;

}

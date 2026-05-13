/*código aqui feito de forma diferente porque o seu não estava funcionando, o meu funciona normalmente, se quiser comparar os códigos para ver onde está o erro fique a vontade*/
let btnTopo = document.getElementById('btn-voltar-topo');
let alvoTopo = document.getElementById('topo');
function toggleBtnTopo() {
    if (window.scrollY > 150) {
        btnTopo.classList.remove('escondendo');
    } else {
        btnTopo.classList.add('escondendo');
    }
}

window.addEventListener('scroll', toggleBtnTopo);

btnTopo.addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

let anoSpan = document.getElementById('ano');

if (anoSpan) {
  anoSpan.textContent = String(new Date().getFullYear());
}
let msgVisita = document.getElementById('msg-visita');
if (msgVisita) {
    if (!sessionStorage.getItem('visitou')) {
        sessionStorage.setItem('visitou', '1');
        msgVisita.textContent = 'Obrigado por visitar meu perfil!';
    } else {
        msgVisita.textContent = 'Nesta aba você já abriu meu perfil antes, seja bem-vindo novamente!';
    }
    
}

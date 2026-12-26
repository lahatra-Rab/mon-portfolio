const burger = document.querySelector('.burger');
const menu = document.querySelector('.liens_nav');
 
function basculer(ouvrir) {
    menu.classList.toggle('ouvert', ouvrir);
    burger.setAttribute('aria-expanded', ouvrir);
    burger.setAttribute('aria-label', ouvrir ? 'Fermer le menu' : 'Ouvrir le menu');
}
 
burger.addEventListener('click', () => basculer(!menu.classList.contains('ouvert')));
 
menu.querySelectorAll('a').forEach(lien => {
    lien.addEventListener('click', () => basculer(false));
});
 
document.addEventListener('keydown', e => {
    if (e.key === 'Escape') basculer(false);
});
'use strict';

const COMBINAISONS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],   // lignes
  [0, 3, 6], [1, 4, 7], [2, 5, 8],   // colonnes
  [0, 4, 8], [2, 4, 6]               // diagonales
];

let grille, joueur, termine, mode, minuterie, premier = 'X';
let scores = { X: 0, O: 0, nuls: 0 };

const $ = (selecteur) => document.querySelector(selecteur);
const message = $('#message');

// Génération des 9 cases dans le DOM
const cases = Array.from({ length: 9 }, (_, i) => {
  const bouton = document.createElement('button');
  bouton.type = 'button';
  bouton.dataset.index = i;
  $('#grille').append(bouton);
  return bouton;
});

const combinaisonGagnante = (g, symbole) =>
  COMBINAISONS.find(c => c.every(i => g[i] === symbole));

const tourOrdi = () => mode === 'ordi' && joueur === 'O' && !termine;

function afficher() {
  cases.forEach((bouton, i) => {
    const valeur = grille[i];
    bouton.textContent = valeur;
    bouton.className = 'case' + (valeur === 'O' ? ' o' : '');
    // aria-disabled (et non disabled) : la case reste accessible au clavier
    bouton.setAttribute('aria-disabled', termine || valeur !== '');
    bouton.setAttribute('aria-label',
      `ligne ${Math.floor(i / 3) + 1}, colonne ${i % 3 + 1}, ${valeur || 'vide'}`);
  });
  $('#scores').textContent = `X : ${scores.X}   O : ${scores.O}   Nuls : ${scores.nuls}`;
}

function annoncer(texte, victoire = false) {
  message.textContent = texte;
  message.classList.toggle('victoire', victoire);
}

function jouer(i) {
  grille[i] = joueur;
  const ligne = combinaisonGagnante(grille, joueur);

  if (ligne) {
    termine = true;
    scores[joueur]++;
    afficher();
    ligne.forEach(n => cases[n].classList.add('gagnante'));
    annoncer(`${joueur} a gagné !`, true);
  } else if (grille.every(v => v !== '')) {
    termine = true;
    scores.nuls++;
    afficher();
    annoncer('Match nul !');
  } else {
    joueur = joueur === 'X' ? 'O' : 'X';
    afficher();
    annoncer(`Au tour de ${joueur}`);
    if (tourOrdi()) minuterie = setTimeout(jouerOrdi, 500);
  }
}

// Stratégie simple : gagner, sinon bloquer, sinon centre, sinon hasard
function jouerOrdi() {
  const libres = grille.map((v, i) => v === '' ? i : null).filter(i => i !== null);
  const coupDecisif = (s) =>
    libres.find(i => combinaisonGagnante(grille.with(i, s), s));
  const choix = coupDecisif('O') ?? coupDecisif('X')
    ?? (grille[4] === '' ? 4 : libres[Math.floor(Math.random() * libres.length)]);
  jouer(choix);
}

function nouvelleManche() {
  clearTimeout(minuterie);
  grille = Array(9).fill('');
  joueur = mode === 'ordi' ? 'X' : premier;
  premier = joueur === 'X' ? 'O' : 'X';   // en duo, on alterne qui commence
  termine = false;
  afficher();
  annoncer(`Au tour de ${joueur}`);
}

function remettreAZero() {
  scores = { X: 0, O: 0, nuls: 0 };
  premier = 'X';
  nouvelleManche();
}

$('#grille').addEventListener('click', (e) => {
  const bouton = e.target.closest('[data-index]');
  if (!bouton || tourOrdi()) return;
  const i = Number(bouton.dataset.index);
  if (termine) return annoncer('Partie terminée : lancez une nouvelle manche.');
  if (grille[i] !== '') return annoncer(`Case déjà jouée. Au tour de ${joueur}`);
  jouer(i);
});

document.querySelectorAll('[data-mode]').forEach(bouton =>
  bouton.addEventListener('click', () => {
    mode = bouton.dataset.mode;
    $('#accueil').hidden = true;
    $('#jeu').hidden = false;
    remettreAZero();
    cases[0].focus();
  }));

$('#manche').addEventListener('click', nouvelleManche);
$('#raz').addEventListener('click', remettreAZero);
$('#retour').addEventListener('click', () => {
  clearTimeout(minuterie);
  $('#jeu').hidden = true;
  $('#accueil').hidden = false;
});
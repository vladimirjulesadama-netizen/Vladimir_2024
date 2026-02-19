/**
 * IFOAD - Script principal
 * Année, date du jour, scroll fluide, carousel, Traitement (carré, racine, sinus, cosinus, factorielle)
 */

document.addEventListener('DOMContentLoaded', function () {
  var yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  var dateJourEl = document.getElementById('date-jour');
  if (dateJourEl) {
    var options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    dateJourEl.textContent = new Date().toLocaleDateString('fr-FR', options);
  }

  var anchors = document.querySelectorAll('a[href^="#"]');
  anchors.forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;
      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  var carousel = document.querySelector('#carouselExample');
  if (carousel) {
    carousel.addEventListener('slide.bs.carousel', function (e) {
      var nextSlide = e.relatedTarget;
      nextSlide.classList.add('fade-in');
      setTimeout(function () {
        nextSlide.classList.remove('fade-in');
      }, 600);
    });
  }

  initMathForm();
});

function initMathForm() {
  var form = document.getElementById('math-form');
  var resultEl = document.getElementById('math-result');
  if (!form || !resultEl) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var operation = document.getElementById('math-operation').value;
    var valueInput = document.getElementById('math-value');
    var raw = valueInput.value.trim();

    if (raw === '') {
      showMathResult('Veuillez entrer une valeur.', true);
      valueInput.focus();
      return;
    }

    var num = parseFloat(raw);
    var result = computeMath(operation, num, raw);

    if (result.error) {
      showMathResult(result.error, true);
    } else {
      showMathResult(result.message, false);
    }
  });
}

function showMathResult(message, isError) {
  var resultEl = document.getElementById('math-result');
  if (!resultEl) return;
  resultEl.textContent = message;
  resultEl.className = 'mt-4 math-result ' + (isError ? 'math-result--error' : 'math-result--ok');
}

function carre(x) {
  return x * x;
}

function racine(x) {
  if (x < 0) return null;
  return Math.sqrt(x);
}

function sinus(x) {
  return Math.sin(x);
}

function cosinus(x) {
  return Math.cos(x);
}

function factorielle(n) {
  if (n < 0 || !Number.isInteger(n)) return null;
  if (n === 0 || n === 1) return 1;
  var f = 1;
  for (var i = 2; i <= n; i++) {
    f *= i;
  }
  return f;
}

function computeMath(operation, num, raw) {
  switch (operation) {
    case 'carre':
      return { message: raw + '² = ' + carre(num) };
    case 'racine': {
      var r = racine(num);
      if (r === null) return { error: 'La racine carrée exige un nombre positif ou nul.' };
      return { message: '√' + raw + ' = ' + r };
    }
    case 'sinus':
      return { message: 'sin(' + raw + ') = ' + sinus(num) };
    case 'cosinus':
      return { message: 'cos(' + raw + ') = ' + cosinus(num) };
    case 'factorielle': {
      var n = parseInt(raw, 10);
      if (raw !== String(n) || n < 0) {
        return { error: 'La factorielle exige un entier naturel (0, 1, 2, …).' };
      }
      var f = factorielle(n);
      if (f === null) return { error: 'Valeur invalide pour la factorielle.' };
      return { message: n + '! = ' + f };
    }
    default:
      return { error: 'Opération inconnue.' };
  }
}

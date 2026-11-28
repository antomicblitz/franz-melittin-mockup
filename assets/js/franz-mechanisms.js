/* F2 mechanism explainers. Lightweight vanilla JS, mech- namespaced, no framework. */
(function () {
  'use strict';

  var MECH_SEQUENCE = 'GIGAVLKVLTTGLPALISWIKRKRQQ';
  var MECH_HYDROPHOBIC_END = 20;

  function mechReady(callback) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', callback);
    } else {
      callback();
    }
  }

  function mechSetPaused(figure, button, paused) {
    figure.classList.toggle('mech-paused', paused);
    button.setAttribute('aria-pressed', String(paused));
    button.textContent = paused ? 'Resume' : 'Pause';
  }

  function mechWireControls() {
    var figures = document.querySelectorAll('[data-mech-controls]');
    Array.prototype.forEach.call(figures, function (figure) {
      var pause = figure.querySelector('[data-mech-action="pause"]');
      var replay = figure.querySelector('[data-mech-action="replay"]');
      if (!pause || !replay) return;

      pause.addEventListener('click', function () {
        mechSetPaused(figure, pause, !figure.classList.contains('mech-paused'));
      });

      replay.addEventListener('click', function () {
        figure.classList.remove('mech-paused');
        figure.classList.add('mech-restart');
        void figure.offsetWidth; /* reflow lets the keyframes start again */
        figure.classList.remove('mech-restart');
        mechSetPaused(figure, pause, false);
      });
    });
  }

  function mechRenderPeptide() {
    var host = document.getElementById('mech-peptide-chain');
    if (!host || host.childElementCount > 0) return;

    var fragment = document.createDocumentFragment();
    for (var index = 0; index < MECH_SEQUENCE.length; index += 1) {
      var letter = MECH_SEQUENCE.charAt(index);
      var charged = index >= MECH_HYDROPHOBIC_END;
      var residue = document.createElement('span');
      residue.className = 'mech-res ' +
        (charged ? 'mech-res--charged' : 'mech-res--hydrophobic') +
        (index === MECH_HYDROPHOBIC_END ? ' mech-res--boundary' : '');
      residue.textContent = letter;
      residue.title = 'Residue ' + (index + 1) + ': ' + letter + ', ' +
        (charged ? 'positively charged region, residues 21 to 26' : 'hydrophobic region, residues 1 to 20');
      fragment.appendChild(residue);
    }
    host.appendChild(fragment);
  }

  function mechInit() {
    mechWireControls();
    mechRenderPeptide();
  }

  mechReady(mechInit);

  if (typeof window !== 'undefined') {
    window.MechMechanisms = Object.freeze({
      init: mechInit,
      sequence: MECH_SEQUENCE,
      hydrophobicEnd: MECH_HYDROPHOBIC_END
    });
  }
}());

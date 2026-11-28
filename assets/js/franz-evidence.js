/* F3 published evidence. Progressive enhancement only: charts and values are
   fully legible without this file. Vanilla JS, ev- namespace, no framework. */
(function () {
  'use strict';

  var evRoot = document.querySelector('.ev-root');
  if (!evRoot) { return; }

  function evText(evNode) {
    return evNode ? (evNode.textContent || '').replace(/\s+/g, ' ').trim() : '';
  }

  function evMakeCell(evTag, evTextValue) {
    var evCell = document.createElement(evTag);
    evCell.textContent = evTextValue;
    return evCell;
  }

  function evRowLabel(evRow, evGeneName) {
    var evLabel = evText(evRow.querySelector('.ev-bar-label, .ev-window-label'));
    return evGeneName ? evGeneName + ', ' + evLabel : evLabel;
  }

  function evBuildValuesTable(evFigure) {
    var evRows = evFigure.querySelectorAll('.ev-bar-row, .ev-window-row');
    if (!evRows.length || evFigure.querySelector('.ev-values')) { return; }

    var evTable = document.createElement('table');
    evTable.className = 'ev-values-table';
    var evHead = document.createElement('thead');
    var evHeadRow = document.createElement('tr');
    evHeadRow.appendChild(evMakeCell('th', 'Condition'));
    evHeadRow.appendChild(evMakeCell('th', 'Reported value'));
    evHead.appendChild(evHeadRow);
    var evBody = document.createElement('tbody');
    var evGeneName = '';

    for (var evIndex = 0; evIndex < evRows.length; evIndex += 1) {
      var evRow = evRows[evIndex];
      var evGroup = evRow.closest('.ev-gene-group');
      if (evGroup) {
        var evName = evGroup.querySelector('.ev-gene-name');
        if (evName) { evGeneName = evText(evName); }
      } else {
        evGeneName = '';
      }
      var evValue = evRow.querySelector('.ev-bar-val, .ev-window-val');
      var evBodyRow = document.createElement('tr');
      evBodyRow.appendChild(evMakeCell('td', evRowLabel(evRow, evGeneName)));
      evBodyRow.appendChild(evMakeCell('td', evText(evValue)));
      evBody.appendChild(evBodyRow);
    }

    evTable.appendChild(evHead);
    evTable.appendChild(evBody);

    var evDetails = document.createElement('details');
    evDetails.className = 'ev-methods ev-values';
    var evSummary = document.createElement('summary');
    evSummary.textContent = 'View exact values as a table';
    evDetails.appendChild(evSummary);
    evDetails.appendChild(evTable);

    var evMethods = evFigure.querySelector('.ev-methods');
    if (evMethods && evMethods.parentNode) {
      evMethods.parentNode.insertBefore(evDetails, evMethods);
    } else {
      evFigure.appendChild(evDetails);
    }
  }

  function evEnhance() {
    var evFigures = evRoot.querySelectorAll('.ev-figure');
    for (var evIndex = 0; evIndex < evFigures.length; evIndex += 1) {
      evBuildValuesTable(evFigures[evIndex]);
    }
    evRoot.setAttribute('data-ev-enhanced', 'true');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', evEnhance);
  } else {
    evEnhance();
  }
}());

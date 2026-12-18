'use strict';

// Window and view background painted before a page loads, matching the sage
// canvas in src/ui/overlay.css so there is no flash in either system theme.
const { nativeTheme } = require('electron');

const CANVAS = { light: '#FAF8F5', dark: '#121713' };

module.exports = {
  CANVAS,
  canvasColor: () => (nativeTheme.shouldUseDarkColors ? CANVAS.dark : CANVAS.light),
};

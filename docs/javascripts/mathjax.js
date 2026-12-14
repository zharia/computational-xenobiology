/* CX mathematical typesetting.
 * MathJax configuration must load before the MathJax component.
 */
window.MathJax = {
  tex: {
    inlineMath: [["\\(", "\\)"]],
    displayMath: [["\\[", "\\]"]],
    processEscapes: true,
    processEnvironments: true
  },
  options: {
    ignoreHtmlClass: ".*|",
    processHtmlClass: "arithmatex"
  },
  chtml: {
    matchFontHeight: false
  }
};

/* Re-typeset content after Material for MkDocs instant navigation. */
document$.subscribe(() => {
  if (!window.MathJax?.typesetPromise) return;
  window.MathJax.startup.output.clearCache();
  window.MathJax.typesetClear();
  window.MathJax.texReset();
  window.MathJax.typesetPromise();
});

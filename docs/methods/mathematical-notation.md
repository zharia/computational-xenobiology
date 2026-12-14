# Mathematical notation

CX uses **MathJax 4** to render mathematical notation throughout the documentation site. Authors write equations in Markdown using LaTeX syntax; the browser typesets them into readable mathematics.

The renderer is configured globally, so equations work in research pages, methods, literature reviews, model descriptions and future publications without page-specific scripts.

## Inline mathematics

Use escaped-parenthesis delimiters for mathematics within a sentence:

`\( ... \)`

For example:

The state field is \(A(\mathbf{x},t)\), and its local neighbourhood potential is \(u(\mathbf{x},t)\).

## Display mathematics

Place escaped-square-bracket delimiters on separate lines for a centred equation:

```text
\[
\frac{\partial A}{\partial t}=G(K*A)
\]
```

This renders as:

\[
\frac{\partial A}{\partial t}=G(K*A)
\]

## Authoring rules

- Prefer \( ... \) for inline expressions and \[ ... \] for display equations.
- Put display delimiters on their own lines, with a blank line before and after the equation.
- Use standard LaTeX commands for symbols, operators, matrices, vectors, subscripts, superscripts and aligned derivations.
- Use `\text{...}` for ordinary words inside equations, and `\mathrm{...}` for upright mathematical labels and units where appropriate.
- Define symbols and state their meaning immediately before or after an equation.
- Number equations manually only when the text refers to those numbers; use stable labels in the surrounding prose.
- Do not use single-dollar delimiters. They are deliberately not enabled because dollar signs are common in ordinary scientific and financial text.
- Keep source expressions in the Markdown. Do not paste screenshots of equations where live mathematical notation is possible.

## Scope and limitations

MathJax renders notation; it does not verify derivations, dimensional consistency, numerical correctness or physical validity. A beautifully typeset equation remains subject to the same scientific scrutiny as any other claim.

The site uses the MathJax TeX input and CommonHTML output components. The runtime is loaded from a version-pinned public CDN; if that service is unavailable or scripts are disabled, the original TeX source remains in the page rather than being replaced by an image.

See [Units, Quantities and Dimensional Consistency](units-and-quantities.md) for CX's conventions on physical quantities, dimensions and units.

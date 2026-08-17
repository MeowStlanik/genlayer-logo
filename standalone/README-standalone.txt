These two files are complete animated SVGs (SMIL animation embedded, no CSS, no JS).
Rename each to .svg before use:

  genlayer-spinner.svg.txt       ->  genlayer-spinner.svg        (light surfaces)
  genlayer-spinner-dark.svg.txt  ->  genlayer-spinner-dark.svg   (dark surfaces)

They are shipped with a .txt extension only because the export pipeline used to
package this submission strips animation elements out of .svg files.

Usage:  <img src="genlayer-spinner.svg" width="24" height="24" alt="">
        or  background-image: url(genlayer-spinner.svg)

For the React component / CSS version (themeable, honours prefers-reduced-motion)
use the files in the parent folder.

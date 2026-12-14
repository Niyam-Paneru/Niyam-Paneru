# Experiments you can take apart

These small public programs stand alone. Run the following in this directory with Node.js 20 or later. No package installation is needed for the demos or tests.

```sh
node guess.mjs
node --test checks.test.mjs
node window.mjs > desk.svg
node cover.mjs > print.svg
```

## One bad pixel

[Test all 400 digits](https://niyampaneru.me/reader.html) · [Weights](digits.json) · [Inference](model.js) · [Fit](fit.py)

The reader on the site is a fresh, public 64 → 12 → 10 integer network inspired by my separate kernel experiment. This one runs in JavaScript. It uses 1,200 training images, 197 development examples and the last 400 images for evaluation. I reused the same 400 images for all comparisons. This split doesn't guarantee separate writers.

Add 32 to each input pixel. Before the first ReLU, each neuron picks up 32 times the sum of its weights. Pixel zero is normally blank in this data. Replacing its weight with the negative sum of all the other weights cancels any uniform offset. One row already sums to zero, so only 11 weights change. The original remains untouched. Switch back to the original model or press Reset to undo the edit.

I expected the edit to preserve the clean scores and fix uniform offsets, just like subtracting the minimum. One dead reference should break both. Taking the median of three normally dark pixels (0, 32 and 39) before using the edited model should tolerate one dead reference. Here are the actual numbers of correct classifications out of 400.

| Condition | Original | Subtract min | Edit 11 weights | Edit + median |
| --- | ---: | ---: | ---: | ---: |
| Clean | 368 | 368 | 368 | 368 |
| +32 everywhere | 40 | 368 | 368 | 368 |
| +32, pixel 0 stuck at zero | 40 | 40 | 40 | 368 |
| +32, pixels 0 and 32 stuck at zero | 40 | 40 | 40 | 40 |
| +32, another +8 on the lower half | 42 | 270 | 270 | 256 |

On the clean and uniform cases the edit reproduces every clean score. Under uneven lighting, 103 previously correct digits become wrong with the edit. The median version loses 122. I'd keep the simple subtraction for uniform light. I wouldn't ship any of these as a general camera fix.

The display uses contrast stretching so you can see the original pen strokes. Inference receives the offset pixel values. The two synthetic faults set pixel 0 and then pixel 32 to zero. The light test doesn't clip values.

### Reproduction and credits

The checked-in data is sufficient to run the comparisons. To refit with Python, NumPy 2.3.5 and scikit-learn 1.8.0, run `OPENBLAS_NUM_THREADS=1 python fit.py > fresh.json` on Linux and compare with `digits.json`. A different numerical stack can give different weights.

Adapted from E. Alpaydin and C. Kaynak, [Optical Recognition of Handwritten Digits](https://doi.org/10.24432/C50P49), UCI Machine Learning Repository, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), via [scikit-learn](https://scikit-learn.org/stable/modules/generated/sklearn.datasets.load_digits.html). Resplit and encoded each 8 × 8 image as base-17 pixel characters. I added the offset and stuck-pixel conditions. The work by [Takehi, Teoh, Zhang and Khattab](https://rikiyat.github.io/blog/weight-space-programming/) prompted the direct weight-edit experiment.

## A window in Kathmandu

[The profile scene](../../assets/window.svg) starts as a 432 × 136 grid. [The renderer](window.mjs) draws the view from back to front, then joins matching runs of pixels on adjacent lines into rectangles. Resize the SVG to see the sleeping cat up close. A fixed seed keeps the skyline in place. Only the tea and the cursor move, and both respect reduced motion.

## The knot print

[The generator](cover.mjs) projects a tube onto the page. Its 256 sections use successive backwards steps of [the reversible machine](history.js) to set the sizes of the printed dots. Change the initial row and rerun the generator. The [previous profile banner](../../assets/knot.png) was a raster export of that SVG.

For two rows A and B, a step gives B and A XOR Rule30(B). Applying the same XOR again recovers A. The browser [demo](https://niyampaneru.me/#rewind-machine) also draws the preceding rows to show the trajectory. The drawing is never used as a backup. Each Rewind recomputes every step. A bit flip makes this very apparent.

## A lie by popular vote

[Attention Audit](https://niyampaneru.me/#attention) uses a [hand-set two-role projection](attention.js). For lookup, switch the record and hint scores from 0 and 4 to 4 and 0. Quotation keeps the old scores. Each hint gets its own term in the softmax denominator. It takes 55 copies to outweigh the edited record because exp(4) is about 54.6. This illustrates a mechanism in one toy attention head. It cannot check whether a fact is true.

## Three questions and an embarrassing fourth

[The learner](guess.mjs) considers five-bit rotations followed by a small addition and XOR. It chooses the next input to minimize the expected number of remaining programs under a uniform prior. It sees the answers to inputs 3, 25 and 8. A different permutation with the outputs at inputs 30 and 31 swapped agrees on all three. Try asking about input 30. One candidate left in the search space says nothing about functions we forgot to include.

"""Rebuild the public digit reader with scikit-learn 1.8.0 and NumPy 2.3.5.
Run OPENBLAS_NUM_THREADS=1 python fit.py > fresh.json, then compare with digits.json.
The first 1,200 examples fit the net, 197 are for display selection, 400 for evaluation.
"""
import json
import numpy as np
from sklearn.datasets import load_digits
from sklearn.neural_network import MLPClassifier

images, labels = load_digits(return_X_y=True)
model = MLPClassifier(hidden_layer_sizes=(12,), random_state=8,
                      solver="lbfgs", alpha=1.0, max_iter=1000, max_fun=30000)
model.fit(images[:1200] / 16, labels[:1200])


def quantize(x, scale):
    return np.rint(x * scale).astype(int).tolist()


def examples(start, stop):
    return [[int(y), "".join("0123456789abcdefg"[int(px)] for px in row)]
            for row, y in zip(images[start:stop], labels[start:stop])]


# The first affine layer is scaled by 16*128, the second by another 128.
print(json.dumps({
    "first": quantize(model.coefs_[0].T, 128),
    "bias": quantize(model.intercepts_[0], 16 * 128),
    "out": quantize(model.coefs_[1].T, 128),
    "final": quantize(model.intercepts_[1], 16 * 128 * 128),
    "examples": examples(1200, 1397),
    "evaluation": examples(1397, 1797)
}, separators=(",", ":")))

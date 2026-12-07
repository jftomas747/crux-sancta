// Nominal mounting interface calculator
const ids = ['mass', 'diam', 'length', 'offset'];

function update() {
    const [m, d, l, o] = ids.map(id => document.getElementById(id).valueAsNumber);
    const out = document.getElementById('result');

    if (![m, d, l, o].every(Number.isFinite) || m < 0 || d <= 0 || l <= 0 || o < 0 || o >= l) {
        out.textContent = 'Enter valid positive dimensions and protrusion smaller than fitting length.';
        return;
    }

    const f = m * 9.81;
    const e = l - o;
    const a = Math.PI * d * e;

    out.textContent = `Weight: ${f.toFixed(2)} N
Embedded length: ${e.toFixed(2)} mm
Nominal interface area: ${a.toFixed(2)} mm²
Nominal interface stress: ${(f / a).toFixed(4)} MPa
Nominal area loss: ${(100 * o / l).toFixed(1)}%
Illustrative bending moment: ${(f * o / 1000).toFixed(5)} N·m`;
}

ids.forEach(id => document.getElementById(id).addEventListener('input', update));
update();

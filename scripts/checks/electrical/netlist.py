"""Independent circuit solver for the answer checks (modified nodal analysis, standard library only).

    from netlist import solve, par, polar

    v, i = solve([('V', 'a', 0, 24), ('R', 'a', 'b', 4), ('R', 'b', 0, 6), ('I', 0, 'b', 2)])
    v['b']        # node voltage, node 0 is ground
    i[0]          # current through part 0, from its first node to its second, through the part

Parts: ('R', p, n, ohms)              resistor, or any impedance as a complex number
       ('V', p, n, volts)             source, + at p (complex for a phasor)
       ('I', p, n, amps)              source, current flows p -> n through the source
       ('E', p, n, gain, cp, cn)      voltage source of gain * (v[cp] - v[cn])
       ('G', p, n, gain, cp, cn)      current source of gain * (v[cp] - v[cn]), p -> n
       ('H', p, n, gain, k)           voltage source of gain * current of part number k (a V, E or R part)
       ('F', p, n, gain, k)           current source of gain * current of part number k, p -> n
Raises ValueError when the circuit has no single answer.
"""
import cmath, math


def par(*z):
    """Impedances in parallel."""
    return 1 / sum(1 / x for x in z)


def polar(magnitude, degrees):
    return cmath.rect(magnitude, math.radians(degrees))


def solve(parts):
    nodes = sorted({str(n) for p in parts for n in (p[1:3] + (p[4:6] if p[0] in 'EG' else ()))} - {'0'})
    col = {n: k for k, n in enumerate(nodes)}
    # every part's current is an unknown, which keeps controlled sources simple
    size = len(nodes) + len(parts)
    a = [[0j] * (size + 1) for _ in range(size)]

    def at(row, node, value):
        if str(node) != '0':
            a[row][col[str(node)]] += value

    for k, p in enumerate(parts):
        kind, plus, minus, value = p[0], p[1], p[2], p[3]
        cur, row = len(nodes) + k, len(nodes) + k
        for node, sign in ((plus, 1), (minus, -1)):
            if str(node) != '0':
                a[col[str(node)]][cur] += sign  # Kirchhoff: currents leaving the node sum to zero
        if kind == 'R':
            at(row, plus, 1); at(row, minus, -1); a[row][cur] -= value
        elif kind == 'V':
            at(row, plus, 1); at(row, minus, -1); a[row][size] = complex(value)
        elif kind == 'I':
            a[row][cur] = 1; a[row][size] = complex(value)
        elif kind == 'E':
            at(row, plus, 1); at(row, minus, -1); at(row, p[4], -value); at(row, p[5], value)
        elif kind == 'G':
            a[row][cur] = 1; at(row, p[4], -value); at(row, p[5], value)
        elif kind == 'H':
            at(row, plus, 1); at(row, minus, -1); a[row][len(nodes) + p[4]] -= value
        elif kind == 'F':
            a[row][cur] = 1; a[row][len(nodes) + p[4]] -= value
        else:
            raise ValueError(f'unknown part {kind}')
    for c in range(size):
        best = max(range(c, size), key=lambda r: abs(a[r][c]))
        if abs(a[best][c]) < 1e-12:
            raise ValueError('the circuit has no single solution (floating node, or sources that conflict)')
        a[c], a[best] = a[best], a[c]
        for r in range(size):
            if r != c and a[r][c]:
                k = a[r][c] / a[c][c]
                a[r] = [x - k * y for x, y in zip(a[r], a[c])]
    x = [a[r][size] / a[r][r] for r in range(size)]
    real = all(abs(complex(v).imag) < 1e-12 * max(1, abs(v)) for v in x) and not any(isinstance(p[3], complex) for p in parts)
    x = [v.real if real else v for v in x]
    volts = {n: x[k] for n, k in col.items()}
    volts['0'] = volts[0] = 0.0
    return volts, x[len(nodes):]

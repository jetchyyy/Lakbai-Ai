"""Answer checks for numa-a (Philippine Civil Service Exam)."""


def numa_001():
    return 48 - 12 // 3 * 2 + (5 - 2) ** 2


def numa_002():
    total, parts = 36000, (4, 3, 5)
    medicine = total * parts[0] / sum(parts)
    return medicine * 1.15


def numa_003():
    seq = [3, 7, 15, 27, 43]
    diffs = [b - a for a, b in zip(seq, seq[1:])]
    step = diffs[-1] + (diffs[-1] - diffs[-2])
    return seq[-1] + step


def numa_004():
    odd_terms = [4, 12, 36]
    ratio = odd_terms[1] // odd_terms[0]
    return odd_terms[-1] * ratio

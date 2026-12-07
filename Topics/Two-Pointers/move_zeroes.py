class Solution(object):
    def moveZeroes(self, n):
        w = 0
        i = 0
        while i < len(n):
            if n[i] != 0:
                n[w] = n[i]
                w += 1
            i += 1
        while w < len(n):
            n[w] = 0
            w += 1
        return n

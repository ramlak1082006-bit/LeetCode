class Solution(object):
    def findMaxAverage(self, n, k):
        l=0
        r=0
        s=0
        while r<k:
            s=s+n[r]
            r+=1
        m=float(s)/k
        while r<len(n):
            s=s-n[l]+n[r]
            m=max(float(s)/k,m)
            r+=1
            l+=1
        return m
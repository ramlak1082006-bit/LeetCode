class Solution(object):
    def sortedSquares(self, n):
        l=0
        r=len(n)-1
        k=[]
        while l<=r:
            if(n[l]**2<n[r]**2):
                k.append(n[r]**2)
                r-=1
            else:
                k.append(n[l]**2)
                l+=1
        k.reverse()
        return k

        
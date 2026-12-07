class Solution(object):
    def removeElement(self, n, v):
        l=0
        w=0
        k=0
        while w<len(n):
            if(n[w]==v):
                k+=1
                w+=1
            else:
                n[l]=n[w]
                w+=1
                l+=1
        return len(n)-k
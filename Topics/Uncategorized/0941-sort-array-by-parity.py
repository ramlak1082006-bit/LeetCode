class Solution(object):
    def sortArrayByParity(self, n):
        l=0
        w=0
        for i in range(len(n)):
            if(n[l]%2==0):
                n[l],n[w]=n[w],n[l]
                l+=1
                w+=1
            else:
                l+=1
        return n



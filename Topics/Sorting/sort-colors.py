class Solution(object):
    def sortColors(self, n):
        l=0
        r=len(n)-1
        i=0
        while i<=r:
            if n[i]==0:
                n[i],n[l]=n[l],n[i]
                l+=1
                i+=1
            elif n[i]==1:
                i+=1
            elif n[i]==2:
                n[i],n[r]=n[r],n[i]
                r-=1
            
        
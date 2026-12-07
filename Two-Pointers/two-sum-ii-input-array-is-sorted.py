class Solution(object):
    def twoSum(self, n, t):
        l=0
        r=len(n)-1
        while l<r:
            if(n[l]+n[r]<t):
                l+=1
            elif(n[l]+n[r]>t):
                r-=1
            else:
                return l+1,r+1
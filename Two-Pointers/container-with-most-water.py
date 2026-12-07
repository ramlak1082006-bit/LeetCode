class Solution(object):
    def maxArea(self, h):
        l=0
        r=len(h)-1
        m=0
        while r>l:
            if((r-l)*min(h[l],h[r])>m):
                m=(r-l)*min(h[l],h[r])
            if(h[l]<h[r]):
                l+=1
            else:
                r-=1
        return m

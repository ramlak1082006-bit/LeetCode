class Solution(object):
    def merge(self, n1, m, n2, n):
        i=m-1
        j=n-1
        w=m+n-1
        while j>=0:
            if(i>=0 and n1[i]<n2[j]):
                n1[w]=n2[j]
                j-=1
            elif(i>=0 and n1[i]>=n2[j]):
                n1[w]=n1[i]
                i-=1
            else:
                n1[w]=n2[j]
                j-=1
            w-=1



class Solution(object):
    def removeDuplicates(self, n):
        w=0
        i=1
        while i<len(n) and w<len(n):
            if(n[i]==n[w]):
                i+=1
            elif (n[i]!=n[w]):
                w+=1
                n[w]=n[i]
                i+=1
        return w+1
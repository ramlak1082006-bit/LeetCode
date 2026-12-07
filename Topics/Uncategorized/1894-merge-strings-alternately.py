class Solution(object):
    def mergeAlternately(self, w1, w2):
        s=""
        w=0
        i=0
        while w<len(w1) and i<len(w2):
            s=s+w1[w]
            w+=1
            s=s+w2[i]
            i+=1
        if(w<len(w1)):
            while w<len(w1):
                s=s+w1[w]
                w+=1
        else:
            while i<len(w2):
                s=s+w2[i]
                i+=1
        return s
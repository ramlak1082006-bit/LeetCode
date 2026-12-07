class Solution(object):
    def isLongPressedName(self, n, t):
        w=len(t)-1
        i=len(n)-1
        while i>=0:
            if(n[i]==t[w] and w>=0):
                i-=1
                w-=1
            elif(w<len(t)-1 and t[w]==t[w+1]):
                if(n[i]!=t[w]):
                    w-=1
            else:
                return False
        return i<0 and t[0]==n[0]
            
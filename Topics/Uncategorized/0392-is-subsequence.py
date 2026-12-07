class Solution(object):
    def isSubsequence(self, s, t):
        w=len(t)-1
        i=len(s)-1
        while  i>=0:
            if(w>=0):
                if(s[i]==t[w]):
                    i-=1
                w-=1
            else:
                if(i>=0):
                    return False
        return True
                

        
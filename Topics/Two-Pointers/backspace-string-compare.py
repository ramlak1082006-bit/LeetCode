
class Solution(object):
    def backspaceCompare(self, s, t):
        w=len(s)-1
        i=len(t)-1
        c1=0
        c2=0

        while w>=0 or i>=0:
            while w>=0:
                if s[w]=="#":
                    c1+=1
                    w-=1
                elif c1>0:
                    c1-=1
                    w-=1
                else:
                    break

            while i>=0:
                if t[i]=="#":
                    c2+=1
                    i-=1
                elif c2>0:
                    c2-=1
                    i-=1
                else:
                    break

            if w>=0 and i>=0:
                if s[w]!=t[i]:
                    return False
                w-=1
                i-=1
            elif w>=0 or i>=0:
                return False

        return True

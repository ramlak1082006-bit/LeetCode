class Solution(object):
    def isPalindrome(self, s):
        i=0
        j=len(s)-1
        s=s.lower()
        while i<j:
            if(s[i].isalnum() and s[j].isalnum()):
                if(s[i]==s[j]):
                    i+=1
                    j-=1
                else:
                    return False
            elif(s[i].isalnum()!=True):
                i+=1
            else:
                j-=1
        return True
            
            
            

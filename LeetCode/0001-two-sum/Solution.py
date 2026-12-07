class Solution(object):
    def twoSum(self, n, t):
        for i in range(len(n)):
            for j in range(i+1,len(n)):
                if(n[i]+n[j]==t):
                    return [i,j]
                    break

        
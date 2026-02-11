import java.util.Scanner;
class Solution {
    public int[] plusOne(int[] digits) {
        int s=0;
        for(int i=0;i<digits.length;i++)
        {
            s=(s*10)+digits[i];
        }
        s=s+1;
        String st=s+"";
        int l=st.length();
        int ar[]=new int[l];
        for(int j=l-1;j>=0;j--)
        {
            ar[j]=s%10;
            s=s/10;
        }
        return ar;
    }

    public static void main(String[] args)
    {
        Scanner s=new Scanner(System.in);
        int digits[]={9,8,7,6,5,4,3,2,1,0};
        System.out.println(plusOne(digits));
    }
}


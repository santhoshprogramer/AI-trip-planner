public class large {
    public static void main(String[]args)
    {
        int[]arr={1,2,3,4,5};
        int positive=0;
        int negative=0;
        int zero=0;
        for(int i=0;i<arr.length;i++)
        {
            if(arr[i]>0)
            {
                positive++;
            }
            if(arr[i]<0)
            {
                negative++;
            }
            if(arr[i]==0)
            {
                zero++;
            }
        }
        System.out.println("Positive numbers: " + positive);
        System.out.println("Negative numbers: " + negative);
        System.out.println("Zero numbers: " + zero);
    }
}

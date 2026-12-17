#include <stdio.h>
int main()
{
    int a[50], n, i, min, max, sum = 0;
    float avg;

    printf("Enter n: ");
    scanf("%d", &n);

    for (i = 0; i < n; i++)
        scanf("%d", &a[i]);

    min = max = a[0];

    for (i = 0; i < n; i++)
    {
        if (a[i] < min)
            min = a[i];
        if (a[i] > max)
            max = a[i];
        sum = sum + a[i];
    }

    avg = (float)sum / n;

    printf("Min = %d\n", min);
    printf("Max = %d\n", max);
    printf("Avg = %.2f\n", avg);
    return 0;
}

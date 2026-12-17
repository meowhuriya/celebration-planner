#include <stdio.h>
int main() 
{
 int a[50], n, i, j, temp;
 printf("Enter number of elements: ");
 scanf("%d", &n);
 printf("Enter elements: ");
 for (i = 0; i < n; i++)
 scanf("%d", &a[i]);
 for (i = 1; i < n; i++) {
 j = i;
 while (j > 0 && a[j - 1] > a[j]) {
 temp = a[j];
 a[j] = a[j - 1];
 a[j - 1] = temp;
 j--;
 }
 }
 printf("Sorted array: ");
 for (i = 0; i < n; i++)
 printf("%d ", a[i]);
 printf("\n");
 return 0;
}
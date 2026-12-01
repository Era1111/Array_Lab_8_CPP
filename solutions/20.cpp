#include <iostream>
using namespace std;
int main() {
    int n, a[105];
    cin >> n;
    for (int i = 1; i <= n; i++) cin >> a[i];
    int answer=1;
    for (int k=0; k<n; k++) {
        if (k>0) {
            int temp=a[k];
            a[k]=a[k+1];
            a[k+1]=temp;
        }
        int len=1;
        for (int i=2; i<=n; i++) {
            if (a[i-1]<a[i]) len++; else len=1;
            if (len>answer) answer=len;
        }
        if (k>0) {
            int temp=a[k];
            a[k]=a[k+1];
            a[k+1]=temp;
        }
    }
    cout << answer;
    return 0;
}

#include <iostream>
using namespace std;
int main() {
    int n, a[105];
    cin >> n;
    for (int i = 1; i <= n; i++) cin >> a[i];
    int L[105], R[105];
    for (int i=1; i<=n; i++) L[i]=R[i]=1;
    for (int i=2; i<=n; i++) {
        if (a[i-1] < a[i]) L[i]=L[i-1]+1;
    }
    for (int i=n-1; i>=1; i--) {
        if (a[i] < a[i+1]) R[i]=R[i+1]+1;
    }
    int answer=1;
    for (int i=1; i<=n; i++) if (L[i]>answer) answer=L[i];
    for (int k=2; k<n; k++) {
        if (a[k-1]<a[k+1]) {
            int len=L[k-1]+R[k+1];
            if (len>answer) answer=len;
        }
    }
    cout << answer;
    return 0;
}

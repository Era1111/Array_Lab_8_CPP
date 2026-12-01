#include <iostream>
using namespace std;
int main() {
    int n, a[105];
    cin >> n;
    for (int i = 1; i <= n; i++) cin >> a[i];
    int len=1, best=1, previous=0;
    for (int i=2; i<=n; i++) {
        int sign=0;
        if (a[i-1]<a[i]) sign=1;
        if (a[i-1]>a[i]) sign=-1;
        if (sign==0) len=1;
        else if (sign==-previous) len++;
        else len=2;
        previous=sign;
        if (len>best) best=len;
    }
    cout << best;
    return 0;
}

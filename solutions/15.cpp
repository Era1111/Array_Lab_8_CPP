#include <iostream>
using namespace std;
int main() {
    int n, a[105];
    cin >> n;
    for (int i = 1; i <= n; i++) cin >> a[i];
    int left=1, last=1, best=1;
    for (int i=2; i<=n; i++) {
        if (a[i-1]>=a[i]) {
            left=last;
            last=i;
        }
        int len=i-left+1;
        if (len>best) best=len;
    }
    cout << best;
    return 0;
}

#include <iostream>
using namespace std;
int main() {
    int n, a[105];
    cin >> n;
    for (int i = 1; i <= n; i++) cin >> a[i];
    int len = 1, best = 1;
    for (int i = 1; i < 2*n; i++) {
        int p = (i-1)%n + 1, q = i%n + 1;
        if (a[p] < a[q]) len++;
        else { len = 1; }
        if (len > n) len = n;
        if (len > best) { best = len; }
    }
    cout << best;
    return 0;
}

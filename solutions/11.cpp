#include <iostream>
using namespace std;
int main() {
    int n, a[105];
    cin >> n;
    for (int i = 1; i <= n; i++) cin >> a[i];
    int len = 1, best = 1, total = 0;
    for (int i = 2; i <= n; i++) {
        if (a[i-1] < a[i]) len++;
        else { len = 1; }
        total += len - 1;
    }
    cout << total;
    return 0;
}

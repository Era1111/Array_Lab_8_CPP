#include <iostream>
using namespace std;
int main() {
    int n, a[105];
    cin >> n;
    for (int i = 1; i <= n; i++) cin >> a[i];
    bool up = true, down = true;
    for (int i = 2; i <= n; i++) {
        if (a[i-1] >= a[i]) up = false;
        if (a[i-1] <= a[i]) down = false;
    }
    if (up) cout << 1;
    else if (down) cout << -1;
    else cout << 0;
    return 0;
}

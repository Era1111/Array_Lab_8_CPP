#include <iostream>
using namespace std;
int main() {
    int n, a[105];
    cin >> n;
    for (int i = 1; i <= n; i++) cin >> a[i];
    int up=1, down=1, equal=1, bu=1, bd=1, be=1;
    for (int i=2; i<=n; i++) {
        if (a[i-1]<a[i]) up++; else up=1;
        if (a[i-1]>a[i]) down++; else down=1;
        if (a[i-1]==a[i]) equal++; else equal=1;
        if (up>bu) bu=up;
        if (down>bd) bd=down;
        if (equal>be) be=equal;
    }
    cout << bu << " " << bd << " " << be;
    return 0;
}

#include <iostream>
using namespace std;
int main() {
    int n, a[105];
    cin >> n;
    for (int i = 1; i <= n; i++) cin >> a[i];
    int count = 0;
    for (int i = 2; i <= n; i++) {
        if (a[i-1] == a[i])
            count++;
    }
    cout << count;
    return 0;
}

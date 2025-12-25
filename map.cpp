#include <iostream>
#include <map>
using namespace std;

int main() 
{
    int s;
    cin >> s;
    int arr[s];
  for(int i= 0;i<s;i++){
    cin >> arr[i];
  }
    
map<int,int> mpp;
for (int i=0;i<s;i++){
  mpp[arr[i]]++;
}
    int q;
    cin >> q;
    while (q--) {
        int c;
        cin >> c;
   cout<< mpp[c] <<endl;
    }
    return 0;
}

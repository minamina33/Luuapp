// アプリの中（重ねた画面）で開かれたときは「るうにもどる」をかくす。
// もどるのは、重ねた画面の ✕ で行う（ここでアプリを開くと、画面の中にもうひとつアプリが出てしまう）
try {
  if (window.top !== window.self) document.documentElement.classList.add('in-app');
} catch {
  document.documentElement.classList.add('in-app');
}

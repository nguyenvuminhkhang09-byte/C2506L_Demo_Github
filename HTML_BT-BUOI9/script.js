function loadDocument(isFail = false) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (isFail) {
        reject("Tải thất bại!");
      } else {
        resolve("Tải thành công!");
      }
    }, 2000);
  });
}

document.getElementById('startBtn').addEventListener('click', () => {
  const status = document.getElementById('status');
  status.textContent = "Đang tải...";
  
  // Đổi true/false để test
  loadDocument(false)
    .then(msg => status.textContent = msg)
    .catch(err => status.textContent = err);
});
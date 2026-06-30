const form = document.getElementById('qr-form');
const input = document.getElementById('qr-input');
const sizeSelect = document.getElementById('size');
const levelSelect = document.getElementById('level');
const output = document.getElementById('qr-output');
const downloadBtn = document.getElementById('download-btn');
const clearBtn = document.getElementById('clear-btn');
const statusText = document.getElementById('status-text');

let qrCanvas = null;

function showEmptyState() {
  output.innerHTML = `
    <div class="empty-state">
      <p>هنوز QR ایجاد نشده است.</p>
      <span>برای شروع، متن یا لینک خود را وارد کنید.</span>
    </div>
  `;
  qrCanvas = null;
  downloadBtn.disabled = true;
  statusText.textContent = 'آماده برای ساخت QR';
}

function setStatus(message) {
  statusText.textContent = message;
}

function generateQr(text) {
  const size = Number(sizeSelect.value);
  const level = levelSelect.value;

  output.innerHTML = '';
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  output.appendChild(canvas);

  QRCode.toCanvas(canvas, text, {
    width: size,
    margin: 2,
    color: {
      dark: '#111827',
      light: '#ffffff',
    },
    errorCorrectionLevel: level,
  }, (error) => {
    if (error) {
      setStatus('خطا در ساخت QR. لطفاً دوباره امتحان کنید.');
      output.innerHTML = `
        <div class="empty-state">
          <p>امکان ساخت QR وجود ندارد.</p>
          <span>لطفاً متن را بررسی کنید.</span>
        </div>
      `;
      return;
    }

    qrCanvas = canvas;
    downloadBtn.disabled = false;
    setStatus('QR با موفقیت ایجاد شد.');
  });
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const value = input.value.trim();

  if (!value) {
    setStatus('لطفاً متن یا لینک را وارد کنید.');
    showEmptyState();
    return;
  }

  setStatus('در حال ایجاد QR...');
  generateQr(value);
});

clearBtn.addEventListener('click', () => {
  input.value = '';
  showEmptyState();
});

downloadBtn.addEventListener('click', () => {
  if (!qrCanvas) return;

  const link = document.createElement('a');
  link.download = 'qr-code.png';
  link.href = qrCanvas.toDataURL('image/png');
  link.click();
  setStatus('تصویر QR دانلود شد.');
});

showEmptyState();

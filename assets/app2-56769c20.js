
// ── CROP MODAL ─────────────────────────────────────────────────────────────
let cropScale = 1, cropX = 0, cropY = 0;
let cropDragging = false, cropLastX = 0, cropLastY = 0;
let cropFile = null;
const CROP_SIZE = 320;

function openCropModal(file) {
  cropFile = file;
  const reader = new FileReader();
  reader.onload = function(e) {
    const img = document.getElementById('crop-img');
    img.onload = function() {
      const ratio = Math.max(CROP_SIZE / img.naturalWidth, CROP_SIZE / img.naturalHeight);
      cropScale = ratio;
      const scaledW = img.naturalWidth * ratio;
      const scaledH = img.naturalHeight * ratio;
      cropX = (CROP_SIZE - scaledW) / 2;
      cropY = scaledH > CROP_SIZE ? -(scaledH - CROP_SIZE) * 0.15 : (CROP_SIZE - scaledH) / 2;
      applyCropTransform();
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
  document.getElementById('crop-modal').classList.add('open');
}

function closeCropModal() {
  document.getElementById('crop-modal').classList.remove('open');
  cropFile = null;
}

function applyCropTransform() {
  const img = document.getElementById('crop-img');
  img.style.width = (img.naturalWidth * cropScale) + 'px';
  img.style.height = (img.naturalHeight * cropScale) + 'px';
  img.style.left = cropX + 'px';
  img.style.top = cropY + 'px';
}

function cropZoom(delta) {
  const img = document.getElementById('crop-img');
  const minScale = Math.max(CROP_SIZE / img.naturalWidth, CROP_SIZE / img.naturalHeight);
  const newScale = Math.max(minScale, cropScale + delta);
  const cx = CROP_SIZE / 2, cy = CROP_SIZE / 2;
  cropX = cx - (cx - cropX) * (newScale / cropScale);
  cropY = cy - (cy - cropY) * (newScale / cropScale);
  cropScale = newScale;
  clampCrop(); applyCropTransform();
}

function clampCrop() {
  const img = document.getElementById('crop-img');
  const w = img.naturalWidth * cropScale, h = img.naturalHeight * cropScale;
  cropX = Math.min(0, Math.max(CROP_SIZE - w, cropX));
  cropY = Math.min(0, Math.max(CROP_SIZE - h, cropY));
}

const cropContainer = document.getElementById('crop-container');
cropContainer.addEventListener('mousedown', function(e) { cropDragging = true; cropLastX = e.clientX; cropLastY = e.clientY; });
document.addEventListener('mousemove', function(e) {
  if (!cropDragging) return;
  cropX += e.clientX - cropLastX; cropY += e.clientY - cropLastY;
  cropLastX = e.clientX; cropLastY = e.clientY;
  clampCrop(); applyCropTransform();
});
document.addEventListener('mouseup', function() { cropDragging = false; });
cropContainer.addEventListener('touchstart', function(e) {
  if (e.touches.length === 1) { cropDragging = true; cropLastX = e.touches[0].clientX; cropLastY = e.touches[0].clientY; }
}, {passive:true});
cropContainer.addEventListener('touchmove', function(e) {
  if (!cropDragging || e.touches.length !== 1) return;
  cropX += e.touches[0].clientX - cropLastX; cropY += e.touches[0].clientY - cropLastY;
  cropLastX = e.touches[0].clientX; cropLastY = e.touches[0].clientY;
  clampCrop(); applyCropTransform();
}, {passive:true});
cropContainer.addEventListener('touchend', function() { cropDragging = false; });
cropContainer.addEventListener('wheel', function(e) { e.preventDefault(); cropZoom(e.deltaY < 0 ? 0.05 : -0.05); }, {passive:false});

function confirmCrop() {
  const img = document.getElementById('crop-img');
  const canvas = document.createElement('canvas');
  canvas.width = CROP_SIZE; canvas.height = CROP_SIZE;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(img, cropX, cropY, img.naturalWidth * cropScale, img.naturalHeight * cropScale);
  canvas.toBlob(function(blob) {
    const croppedFile = new File([blob], cropFile.name, {type: 'image/jpeg'});
    facesQueue = [croppedFile];
    const preview = document.getElementById('faces-preview-container');
    preview.innerHTML = '';
    const prevImg = document.createElement('img');
    prevImg.src = canvas.toDataURL();
    prevImg.style.cssText = 'width:80px;height:80px;object-fit:cover;border-radius:8px;border:2px solid #c4b5fd';
    preview.appendChild(prevImg);
    closeCropModal();
    document.getElementById('faces-form').style.display = 'block';
  }, 'image/jpeg', 0.92);
}

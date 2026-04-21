// Função para processar o upload de imagem
document.getElementById('imageInput').addEventListener('change', function(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const img = new Image();
            img.onload = function() {
                displayImages(img, e.target.result);
                document.getElementById('controls').style.display = 'block';
            };
            img.src = e.target.result;
        };
        reader.readAsDataURL(file);
    }
});

// Atualizar qualidade em tempo real
document.getElementById('quality').addEventListener('input', function() {
    document.getElementById('qualityValue').textContent = this.value;
    if (document.getElementById('original-img').src) {
        const img = new Image();
        img.onload = function() {
            displayImages(img, document.getElementById('original-img').src);
        };
        img.src = document.getElementById('original-img').src;
    }
});

// Atualizar tipo de compressão
document.getElementById('compressionType').addEventListener('change', function() {
    if (document.getElementById('original-img').src) {
        const img = new Image();
        img.onload = function() {
            displayImages(img, document.getElementById('original-img').src);
        };
        img.src = document.getElementById('original-img').src;
    }
});

// Função para exibir as imagens: original, lossy e lossless
function displayImages(img, originalDataURL) {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = img.width;
    canvas.height = img.height;
    ctx.drawImage(img, 0, 0);

    // Original
    document.getElementById('original-img').src = originalDataURL;
    document.getElementById('original-img').style.display = 'block';
    const originalSize = Math.round(originalDataURL.length * 0.75 / 1024);
    document.getElementById('original-size').textContent = `Tamanho: ${originalSize} KB`;
    document.getElementById('download-original').href = originalDataURL;
    document.getElementById('download-original').style.display = 'inline';

    // Lossy
    const type = document.getElementById('compressionType').value;
    const quality = parseFloat(document.getElementById('quality').value);
    const lossyDataURL = canvas.toDataURL(type, quality);
    document.getElementById('lossy-img').src = lossyDataURL;
    document.getElementById('lossy-img').style.display = 'block';
    const lossySize = Math.round(lossyDataURL.length * 0.75 / 1024);
    document.getElementById('lossy-size').textContent = `Tamanho: ${lossySize} KB (${type.split('/')[1].toUpperCase()}, Qualidade: ${quality})`;
    document.getElementById('download-lossy').href = lossyDataURL;
    document.getElementById('download-lossy').download = `lossy.${type.split('/')[1]}`;
    document.getElementById('download-lossy').style.display = 'inline';

    // Lossless (PNG)
    const losslessDataURL = canvas.toDataURL('image/png');
    document.getElementById('lossless-img').src = losslessDataURL;
    document.getElementById('lossless-img').style.display = 'block';
    const losslessSize = Math.round(losslessDataURL.length * 0.75 / 1024);
    document.getElementById('lossless-size').textContent = `Tamanho: ${losslessSize} KB (PNG)`;
    document.getElementById('download-lossless').href = losslessDataURL;
    document.getElementById('download-lossless').style.display = 'inline';
}

// Remover as funções antigas de toggle, pois não são mais necessárias
// function toggleLossy() { ... }
// function toggleLossless() { ... }
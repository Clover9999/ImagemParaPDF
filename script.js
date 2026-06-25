const imageInput = document.getElementById("imageInput");
const preview = document.getElementById("preview");
const convertBtn = document.getElementById("convertBtn");

let selectedImages = [];

imageInput.addEventListener("change", function () {
  selectedImages = Array.from(this.files);
  preview.innerHTML = "";

  selectedImages.forEach(file => {
    const img = document.createElement("img");
    img.src = URL.createObjectURL(file);
    preview.appendChild(img);
  });
});

convertBtn.addEventListener("click", async function () {
  if (selectedImages.length === 0) {
    alert("Selecione pelo menos uma imagem.");
    return;
  }

  const { jsPDF } = window.jspdf;
  const pdf = new jsPDF();

  for (let i = 0; i < selectedImages.length; i++) {
    const imageData = await readFileAsDataURL(selectedImages[i]);

    if (i > 0) {
      pdf.addPage();
    }

    pdf.addImage(imageData, "JPEG", 10, 10, 190, 0);
  }

  pdf.save("imagens-convertidas.pdf");
});

function readFileAsDataURL(file) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.readAsDataURL(file);
  });
}
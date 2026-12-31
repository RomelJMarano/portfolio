// Draws page 1 of each certificate PDF inside its card
document.querySelectorAll("[data-pdf]").forEach(async (box) => {
  const url = box.dataset.pdf;
  try {
    pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
    const pdf = await pdfjsLib.getDocument({ url, isEvalSupported: false }).promise;
    const page = await pdf.getPage(1);
    const scale = 1000 / page.getViewport({ scale: 1 }).width;
    const viewport = page.getViewport({ scale });
    const canvas = document.createElement("canvas");
    canvas.width = viewport.width;
    canvas.height = viewport.height;
    canvas.setAttribute("aria-label", box.dataset.title);
    await page.render({ canvasContext: canvas.getContext("2d"), viewport }).promise;
    box.replaceChildren(canvas);
  } catch (e) {
    // Fallback, e.g. when index.html is opened straight from your computer
    const frame = document.createElement("iframe");
    frame.src = url + "#toolbar=0&view=FitH";
    frame.title = box.dataset.title;
    box.replaceChildren(frame);
  }
});

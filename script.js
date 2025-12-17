let model;

// Load model
async function loadModel() {
    model = await mobilenet.load();
    console.log("Model Loaded");
}

loadModel();

document.getElementById("imageUpload").addEventListener("change", async function(event) {
    const img = document.getElementById("preview");
    img.src = URL.createObjectURL(event.target.files[0]);

    img.onload = async () => {
        const predictions = await model.classify(img);

        console.log(predictions);

        let label = "Unknown";

        predictions.forEach(p => {
            if (p.className.toLowerCase().includes("cat")) {
                label = "🐱 This is a CAT";
            }
            if (p.className.toLowerCase().includes("dog")) {
                label = "🐶 This is a DOG";
            }
        });

        document.getElementById("result").innerText = label;
    };
});

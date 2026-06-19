let filesArray = JSON.parse(localStorage.getItem("proFiles")) || [];

const dropZone = document.getElementById("dropZone");
const input = document.getElementById("fileInput");

/* Upload via button */
input.addEventListener("change", handleFiles);

/* Drag & Drop */
dropZone.addEventListener("dragover", e => {
    e.preventDefault();
    dropZone.classList.add("dragover");
});

dropZone.addEventListener("dragleave", () => {
    dropZone.classList.remove("dragover");
});

dropZone.addEventListener("drop", e => {
    e.preventDefault();
    dropZone.classList.remove("dragover");
    handleFiles({ target: { files: e.dataTransfer.files } });
});

/* Handle files */
function handleFiles(event) {
    const files = event.target.files;

    for (let file of files) {
        const reader = new FileReader();

        reader.onload = function(e) {
            filesArray.push({
                name: file.name,
                data: e.target.result
            });

            localStorage.setItem("proFiles", JSON.stringify(filesArray));
            displayFiles();
        };

        reader.readAsDataURL(file);
    }
}

/* Display */
function displayFiles() {
    const list = document.getElementById("fileList");
    list.innerHTML = "";

    filesArray.forEach((file, index) => {
        const div = document.createElement("div");
        div.className = "file";

        div.innerHTML = `
            <span class="file-name">${file.name}</span>
            <div class="actions">
                <button class="download" onclick="downloadFile(${index})">Download</button>
                <button class="delete" onclick="deleteFile(${index})">Delete</button>
            </div>
        `;

        list.appendChild(div);
    });
}

/* Download */
function downloadFile(index) {
    const file = filesArray[index];

    const a = document.createElement("a");
    a.href = file.data;
    a.download = file.name;
    a.click();
}

/* Delete */
function deleteFile(index) {
    filesArray.splice(index, 1);
    localStorage.setItem("proFiles", JSON.stringify(filesArray));
    displayFiles();
}

window.onload = displayFiles;
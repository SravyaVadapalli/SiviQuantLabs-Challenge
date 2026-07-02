import { displayDieline } from './boxBuilder';
export function initUpload(){

    const input = document.getElementById("fileInput");
    const preview = document.getElementById("previewImage");
    const placeholder = document.getElementById("placeholderText");

    input.addEventListener("change",(event)=>{

        const file = event.target.files[0];

        if(!file) return;

        const reader = new FileReader();

        reader.onload=(e)=>{

            preview.src=e.target.result;

            preview.style.display="block";

            placeholder.style.display="none";

            displayDieline(e.target.result);

        }

        reader.readAsDataURL(file);

    });

}
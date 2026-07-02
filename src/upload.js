import * as THREE from 'three';

export let uploadedTexture = null;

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

            const loader = new THREE.TextureLoader();
            loader.load(e.target.result, (texture) => {
                texture.wrapS = THREE.ClampToEdgeWrapping;
                texture.wrapT = THREE.ClampToEdgeWrapping;
                texture.flipY = false;
                texture.needsUpdate = true;
                uploadedTexture = texture;
            });

        }

        reader.readAsDataURL(file);

    });

}
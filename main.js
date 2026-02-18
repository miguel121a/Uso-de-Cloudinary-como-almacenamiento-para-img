const cloudname = "dwfvqjb30";
const upload_preset = "cargaImagenes_actividad";

const inputImg = document.getElementById("inputImg");
const imagen = document.getElementById("imagen");
const boton = document.getElementById("btnSubir");
const estado = document.getElementById("status");

const subirImagen = () => {
    const img = inputImg.files[0];

    if (!img) {
        alert("Por favor selecciona una imagen");
        return;
    }

    if (!img.type.startsWith("image/")) {
        alert("Solo se permiten archivos de tipo imagen");
        return;
    }

    boton.disabled = true;

    estado.textContent = "Subiendo imagen...";

    const formData = new FormData();

    formData.append('file', img);

    formData.append('upload_preset', upload_preset)

    fetch(`https://api.cloudinary.com/v1_1/${cloudname}/image/upload`, {
        method: 'POST',
        body: formData
    })
        .then(respuesta => {
            if(!respuesta.ok)
                throw new Error("Fallar al subir la imagen");
            return respuesta.json();
        })
        .then(data => {
            estado.textContent = "Imagen subida con éxito";
            alert("Imagen subida con exito");
            imagen.src = data.secure_url;
        })
        .catch(error => {
            console.log("Eror:", error);
            alert("Error al subir la imagen, revisa la consola");
        })
        .finally(() => {
            boton.disabled = false;
         });
}
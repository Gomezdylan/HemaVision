import mountainUpload from "../assets/mountainUpload.jpeg";
import { apiFetch } from "../api";
function ImageUpload( {setResults, setImage} ){
    return(
        <div className="image-upload">

            <img src={mountainUpload} className="upload-Mnt" />
            <h2>
                Upload Image
            </h2>
            <p>Upload blood smear images in JPG or PNG format for analysis</p>

            <input
                type="file"
                accept=".jpg,jpeg,.png"
                onChange={(event) => {
                    const file = event.target.files[0]; // what the user uploads
                    if (!file) return;

                    console.log(file.name, file.type);

                    if(file.type !== "image/jpeg" && file.type !== "image/png"){
                        alert("Please Choose a JPG or PNG image.");
                        event.target.value = "";
                        return;
                    }

                    setImage(file);

                    const formData = new FormData();
                    formData.append("file", file);
                    apiFetch("http://127.0.0.1:8000/predict",{ // FastAPI server where predict is
                        method: "POST", // Sending the data
                        body: formData // the image upload
                    })
                    .then(response => response.json()) // receive response back in java object
                    .then(data => {
                        setResults(data);
                    })
                    .catch(error => {
                        console.error("Error:", error);
                    })
                }
            }
            />
        </div>

    );
}

export default ImageUpload;
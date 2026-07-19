import axios from "axios";

type axios_response = {
    data: string;
}

export const ingest = async (file: File) => {

    const formData = new FormData();

    // 2. Append the file (Ensure 'file' matches your backend's expected parameter key)
    formData.append('file', file);

    const response = await axios.post("http://localhost:8000/document/Upload-document",
        formData
    )
    if (response.data != null) {
        // console.log(response.data)
        // console.log(response.data.message);
        let data: axios_response = {
            "data": response.data.message
        }
        return data;
    } else {
        return response.data;
    }

};

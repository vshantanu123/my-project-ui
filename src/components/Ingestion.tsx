import React, {useState} from 'react'
import {ingest} from "../services/ingestion.ts";

function Ingestion() {
    const [selectedFile, setSelectedFile] = useState<File | null>(null)
    const [uploadStatus, setUploadStatus] = useState<string>('')
    const [uploading, setUploading] = useState<boolean>(false)
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            setSelectedFile(e.target.files[0])
        }
    }

    const handleUpload = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!selectedFile) {
            setUploadStatus('Please select at least one file.')
            return
        }
        setUploading(true)
        const response_data = await ingest(selectedFile)
        // console.log(response_data)

        setTimeout(async () => {
            setUploadStatus(response_data.data)
            setSelectedFile(null)
            const fileInput = document.getElementById('fileInput') as HTMLInputElement
            if (fileInput) fileInput.value = ''
            setUploading(false)
        }, 2000)
    }

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <div className="card shadow">
                        <div className="card-header bg-primary text-white">
                            <h3 className="card-title mb-0">File Ingestion</h3>
                        </div>
                        <div className="card-body">
                            <form onSubmit={handleUpload}>
                                <div className="mb-3">
                                    <label htmlFor="fileInput" className="form-label">
                                        Choose only one file to upload (json, csv, pdf)
                                    </label>
                                    <input
                                        className="form-control"
                                        type="file"
                                        id="fileInput"
                                        onChange={handleFileChange}
                                    />
                                </div>
                                <div className="d-grid">
                                    <button
                                        className="btn btn-primary"
                                        type="submit"
                                        disabled={!selectedFile && uploading}
                                    >
                                        Upload
                                    </button>
                                </div>
                            </form>
                            {uploading && <div className="spinner-border text-primary" role="status">
                                <span className="visually-hidden">UpLoading...</span>
                            </div>}
                            {!uploading && uploadStatus && (
                                <div
                                    className={`alert mt-3 ${uploadStatus !== "" ? 'alert-success' : 'alert-info'}`}>
                                    {uploadStatus}
                                </div>
                            )}
                        </div>
                        <div className="card-footer text-muted">
                            Supported formats: PDF, CSV, JSON
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Ingestion

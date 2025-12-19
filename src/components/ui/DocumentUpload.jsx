import { useRef } from 'react'
import { Upload, X, FileText } from 'lucide-react'

export default function DocumentUpload({
    documents = [],
    onChange,
    maxDocuments = 10,
    allowedTypes = ['application/pdf', 'image/jpeg', 'image/png'],
    allowedExtensions = ['.pdf', '.jpg', '.jpeg', '.png']
}) {
    const fileInputRef = useRef(null)

    const handleFileChange = (e) => {
        const files = Array.from(e.target.files)
        if (files.length > 0) {
            // Check if adding these files exceeds maxDocuments
            if (documents.length + files.length > maxDocuments) {
                alert(`You can only upload up to ${maxDocuments} documents.`)
                return
            }

            // Validate file types
            const invalidFiles = files.filter(file => !allowedTypes.includes(file.type))
            if (invalidFiles.length > 0) {
                alert(`Invalid file types. Allowed formats: ${allowedExtensions.join(', ')}`)
                return
            }

            // Create document objects
            const newDocuments = files.map(file => ({
                file,
                name: file.name,
                size: file.size,
                type: file.type,
                preview: URL.createObjectURL(file)
            }))

            onChange([...documents, ...newDocuments])
        }
    }

    const handleRemove = (index) => {
        const newDocuments = [...documents]
        // Revoke object URL to avoid memory leaks
        if (newDocuments[index].preview) {
            URL.revokeObjectURL(newDocuments[index].preview)
        }
        newDocuments.splice(index, 1)
        onChange(newDocuments)
    }

    const formatFileSize = (bytes) => {
        if (bytes === 0) return '0 Bytes'
        const k = 1024
        const sizes = ['Bytes', 'KB', 'MB', 'GB']
        const i = Math.floor(Math.log(bytes) / Math.log(k))
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
    }

    const getFileIcon = (type) => {
        if (type.startsWith('image/')) {
            return <FileText className="h-6 w-6 text-blue-500" />
        }
        return <FileText className="h-6 w-6 text-gray-500" />
    }

    const triggerFileInput = () => {
        fileInputRef.current.click()
    }

    return (
        <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {documents.map((doc, index) => (
                    <div key={index} className="relative rounded-lg border border-gray-200 p-3 group hover:bg-gray-50 transition-colors">
                        <div className="flex items-start gap-3">
                            <div className="flex-shrink-0 mt-1">
                                {getFileIcon(doc.type)}
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-gray-900 truncate" title={doc.name}>
                                    {doc.name}
                                </p>
                                <p className="text-xs text-gray-500">
                                    {formatFileSize(doc.size)}
                                </p>
                            </div>
                            <button
                                onClick={(e) => {
                                    e.preventDefault()
                                    handleRemove(index)
                                }}
                                className="flex-shrink-0 p-1 text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                                <X className="h-4 w-4" />
                            </button>
                        </div>
                    </div>
                ))}

                {documents.length < maxDocuments && (
                    <div
                        onClick={triggerFileInput}
                        className="rounded-lg border-2 border-dashed border-gray-300 hover:border-primary hover:bg-primary/5 flex flex-col items-center justify-center p-4 cursor-pointer transition-colors text-center"
                    >
                        <Upload className="h-6 w-6 text-gray-400 mb-1" />
                        <span className="text-sm text-gray-500 font-medium">Upload Document</span>
                        <span className="text-xs text-gray-400 mt-1">
                            {allowedExtensions.join(', ')}
                        </span>
                        <input
                            type="file"
                            ref={fileInputRef}
                            className="hidden"
                            accept={allowedExtensions.join(',')}
                            multiple
                            onChange={handleFileChange}
                        />
                    </div>
                )}
            </div>
            <p className="text-xs text-gray-500">
                {documents.length} / {maxDocuments} documents uploaded. Max file size: 15MB each.
            </p>
        </div>
    )
}
import { useRef } from 'react'
import { Upload, X } from 'lucide-react'

export default function ImageUpload({ images = [], onChange, maxImages = 5 }) {
    const fileInputRef = useRef(null)

    const handleFileChange = (e) => {
        const files = Array.from(e.target.files)
        if (files.length > 0) {
            // Check if adding these files exceeds maxImages
            if (images.length + files.length > maxImages) {
                alert(`You can only upload up to ${maxImages} images.`)
                return
            }

            // Create preview URLs
            const newImages = files.map(file => ({
                file,
                preview: URL.createObjectURL(file)
            }))

            onChange([...images, ...newImages])
        }
    }

    const handleRemove = (index) => {
        const newImages = [...images]
        // Revoke object URL to avoid memory leaks
        if (newImages[index].preview) {
            URL.revokeObjectURL(newImages[index].preview)
        }
        newImages.splice(index, 1)
        onChange(newImages)
    }

    const triggerFileInput = () => {
        fileInputRef.current.click()
    }

    return (
        <div className="space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {images.map((image, index) => (
                    <div key={index} className="relative aspect-square rounded-lg overflow-hidden border border-gray-200 group">
                        <img
                            src={image.preview || image} // Handle both file objects with preview and string URLs
                            alt={`Preview ${index}`}
                            className="w-full h-full object-cover"
                        />
                        <button
                            onClick={(e) => {
                                e.preventDefault() // Prevent form submission if inside a form
                                handleRemove(index)
                            }}
                            className="absolute top-2 right-2 p-1 bg-red-500 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                            <X className="h-4 w-4" />
                        </button>
                    </div>
                ))}

                {images.length < maxImages && (
                    <div
                        onClick={triggerFileInput}
                        className="aspect-square rounded-lg border-2 border-dashed border-gray-300 hover:border-primary hover:bg-primary/5 flex flex-col items-center justify-center cursor-pointer transition-colors"
                    >
                        <Upload className="h-8 w-8 text-gray-400 mb-2" />
                        <span className="text-sm text-gray-500 font-medium">Add Photo</span>
                        <input
                            type="file"
                            ref={fileInputRef}
                            className="hidden"
                            accept="image/*"
                            multiple
                            onChange={handleFileChange}
                        />
                    </div>
                )}
            </div>
            <p className="text-xs text-gray-500">
                {images.length} / {maxImages} images uploaded. Supported formats: JPG, PNG.
            </p>
        </div>
    )
}

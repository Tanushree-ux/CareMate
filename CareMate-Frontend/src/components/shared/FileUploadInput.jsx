import { useRef } from 'react'
import { Upload, X, FileText } from 'lucide-react'

export default function FileUploadInput({ label, accept = 'image/*', file, onChange, onRemove, error }) {
  const inputRef = useRef()
  return (
    <div>
      {label && <p className="label">{label}</p>}
      {file ? (
        <div className="flex items-center gap-3 p-3 bg-primary-50 border border-primary-200 rounded-xl">
          <FileText className="w-5 h-5 text-primary-600 flex-shrink-0" />
          <span className="text-sm text-primary-700 truncate flex-1">{file.name || 'Uploaded file'}</span>
          <button type="button" onClick={onRemove} className="text-primary-400 hover:text-primary-600">
            <X className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="w-full border-2 border-dashed border-neutral-200 rounded-xl p-6 flex flex-col items-center gap-2 hover:border-primary-300 hover:bg-primary-50 transition-colors"
        >
          <Upload className="w-6 h-6 text-neutral-400" />
          <span className="text-sm text-neutral-500">Click to upload</span>
          <span className="text-xs text-neutral-400">{accept.replace(/\*/g, 'all').toUpperCase()}</span>
        </button>
      )}
      <input ref={inputRef} type="file" accept={accept} onChange={(e) => onChange(e.target.files[0])} className="hidden" />
      {error && <p className="field-error">{error}</p>}
    </div>
  )
}

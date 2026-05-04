import { UploadCloud } from 'lucide-react'

export function FileUploadZone({
  accept = '.pdf,.png,.jpg,.jpeg',
  onFiles,
  label = 'Drag files or browse',
}) {
  return (
    <label className="group flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50/80 px-6 py-10 transition hover:border-teal-400 hover:bg-teal-50/30 dark:border-slate-600 dark:bg-slate-800/40 dark:hover:border-teal-500 dark:hover:bg-teal-950/20">
      <input
        type="file"
        className="sr-only"
        accept={accept}
        multiple
        onChange={(e) => onFiles?.(Array.from(e.target.files || []))}
      />
      <UploadCloud className="mb-3 h-10 w-10 text-slate-400 transition group-hover:text-teal-600 dark:group-hover:text-teal-400" />
      <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
        {label}
      </span>
      <span className="mt-1 text-xs text-slate-500">PDF, PNG, JPG up to 10MB</span>
    </label>
  )
}

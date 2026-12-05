// resources/js/Shared/ui/media/document/DocumentUpload.tsx
import { useRef, type ChangeEvent } from 'react';
import { FileText } from 'lucide-react';
import { processFiles, type MediaError, type MediaItem, type MediaRules } from '../media.types';

interface DocumentUploadProps {
    title?: string;
    hint?: string;
    multiple?: boolean;
    rules?: Partial<MediaRules>;
    onUpload: (items: MediaItem[]) => void;
    onError?: (errors: MediaError[]) => void;
    className?: string;
}

export function DocumentUpload({
    title = 'Enviar documentos',
    hint = 'Haz clic para seleccionar archivos',
    multiple = true,
    rules,
    onUpload,
    onError,
    className = '',
}: DocumentUploadProps) {
    const inputRef = useRef<HTMLInputElement>(null);

    const accept = (rules?.accept ?? ['pdf', 'doc', 'docx', 'png', 'jpg', 'jpeg'])
        .map((ext) => `.${ext}`)
        .join(',');

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files ?? []);
        e.target.value = '';
        if (files.length === 0) return;

        const { items, errors } = processFiles(files, rules);
        if (items.length > 0) onUpload(items);
        if (errors.length > 0) onError?.(errors);
    };

    return (
        <div className={className}>
            <input
                ref={inputRef}
                type="file"
                multiple={multiple}
                accept={accept}
                className="hidden"
                onChange={handleChange}
            />
            <button
                type="button"
                onClick={() => inputRef.current?.click()}
                className="group flex w-full cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-[var(--media-border)] bg-[var(--media-bg-muted)] px-4 py-3 text-[var(--media-text-muted)] transition hover:border-[var(--media-accent)] hover:bg-[var(--media-bg)]"
            >
                <FileText className="mb-1 h-7 w-7 text-[var(--media-accent)] transition-transform group-hover:scale-110" />
                <span className="text-xs font-semibold text-[var(--media-text)]">{title}</span>
                <span className="mt-0.5 text-[10px] text-[var(--media-text-muted)]">{hint}</span>
            </button>
        </div>
    );
}

export default DocumentUpload;

// resources/js/Shared/ui/media/document/DocumentListBox.tsx
import { FileText, Download, Plus } from 'lucide-react';

export interface DocumentItem {
    id: string | number;
    title: string;
    fileType: string;
    fileSize: string;
    downloadUrl?: string;
    onDownload?: () => void;
}

export interface DocumentListBoxProps {
    documents: DocumentItem[];
    title?: string;
    emptyLabel?: string;
    addLabel?: string;
    onAddDocument?: () => void;
    maxHeight?: string;
    className?: string;
}

export function DocumentListBox({
    documents,
    title = 'Documentos',
    emptyLabel = 'No hay documentos registrados.',
    addLabel = 'Agregar',
    onAddDocument,
    maxHeight = 'max-h-72',
    className = '',
}: DocumentListBoxProps) {
    return (
        <div className={`flex flex-col gap-4 rounded-xl border border-[var(--media-border)] bg-[var(--media-bg)] p-5 text-[var(--media-text)] ${className}`}>
            <div className="flex items-center justify-between border-b border-[var(--media-border)] pb-3">
                <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-[var(--media-accent)] p-2 text-[var(--media-accent-text)]">
                        <FileText className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-semibold tracking-wide">{title}</h3>
                </div>

                {onAddDocument && (
                    <button
                        type="button"
                        onClick={onAddDocument}
                        className="flex cursor-pointer items-center gap-1.5 rounded-lg bg-[var(--media-accent)] px-3 py-2 text-xs font-bold text-[var(--media-accent-text)] transition-opacity hover:opacity-90"
                    >
                        <Plus className="h-4 w-4" />
                        {addLabel}
                    </button>
                )}
            </div>

            <div className={`flex flex-col gap-2.5 overflow-y-auto pr-1 ${maxHeight}`}>
                {documents.length === 0 && (
                    <p className="py-8 text-center text-xs text-[var(--media-text-muted)]">{emptyLabel}</p>
                )}

                {documents.map((doc) => (
                    <div
                        key={doc.id}
                        className="flex items-center justify-between gap-4 rounded-lg border border-[var(--media-border)] bg-[var(--media-bg-muted)] p-3 transition-colors hover:border-[var(--media-accent)]"
                    >
                        <div className="flex min-w-0 items-center gap-3">
                            <div className="shrink-0 rounded-lg bg-[var(--media-bg)] p-2.5 text-[var(--media-text-muted)]">
                                <FileText className="h-5 w-5" />
                            </div>
                            <div className="min-w-0">
                                <h4 className="truncate text-xs font-bold text-[var(--media-text)]">{doc.title}</h4>
                                <p className="mt-0.5 text-[11px] text-[var(--media-text-muted)]">
                                    <span className="font-semibold uppercase text-[var(--media-text)]">{doc.fileType}</span> • {doc.fileSize}
                                </p>
                            </div>
                        </div>

                        <a
                            href={doc.downloadUrl ?? '#'}
                            download
                            title="Descargar documento"
                            aria-label={`Descargar ${doc.title}`}
                            onClick={(e) => {
                                if (doc.onDownload) {
                                    e.preventDefault();
                                    doc.onDownload();
                                }
                            }}
                            className="shrink-0 cursor-pointer rounded-lg border border-[var(--media-border)] p-2 text-[var(--media-text-muted)] transition-colors hover:bg-[var(--media-bg)] hover:text-[var(--media-text)]"
                        >
                            <Download className="h-4 w-4" />
                        </a>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default DocumentListBox;

/** Small browser file helpers (download, read, drop zone, print). */
export function downloadBlob(blob: Blob, name: string): void {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = name
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export function readAsText(file: File): Promise<string> {
  return file.text()
}

export function printToPdf(): void {
  window.print()
}

/** Calls onFiles with dropped files; returns a teardown function. */
export function onDropZone(el: HTMLElement, onFiles: (files: File[]) => void): () => void {
  const over = (e: DragEvent) => e.preventDefault()
  const drop = (e: DragEvent) => {
    e.preventDefault()
    const files = Array.from(e.dataTransfer?.files ?? [])
    if (files.length) onFiles(files)
  }
  el.addEventListener('dragover', over)
  el.addEventListener('drop', drop)
  return () => {
    el.removeEventListener('dragover', over)
    el.removeEventListener('drop', drop)
  }
}

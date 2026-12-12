'use client'

import { ChatAttachment, Dialog } from '@velocityuikit/velocityui'
import { useState } from 'react'

export type SampleFile =
  | { variant: 'image'; src: string; fileName: string }
  | { variant: 'file'; text: string; fileName: string }

export function SampleAttachment({ file }: { file: SampleFile }) {
  const [open, setOpen] = useState(false)
  if (file.variant === 'file') {
    const download = () => {
      const link = document.createElement('a')
      link.download = file.fileName
      link.href = 'data:text/plain;charset=utf-8,' + encodeURIComponent(file.text)
      link.click()
    }
    return <ChatAttachment fileName={file.fileName} fileSize={new TextEncoder().encode(file.text).length + ' bytes'} onDownload={download} />
  }
  return (
    <>
      <ChatAttachment {...file} onPreview={() => setOpen(true)} />
      <Dialog open={open} onClose={() => setOpen(false)} title={file.fileName}>
        <Dialog.Body>
          <img alt={file.fileName} src={file.src} className="w-full rounded-lg" />
        </Dialog.Body>
      </Dialog>
    </>
  )
}

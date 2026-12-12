'use client'

import { SampleAttachment } from '@/components/examples/SampleAttachment'
import { ChatAttachment } from '@velocityuikit/velocityui'

export function ChatAttachmentPreview() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-vui-text-subtle">File</p>
        <SampleAttachment file={{ variant: 'file', fileName: 'release-notes.txt', text: 'Sample release notes\nAdded keyboard navigation and a compact layout.\n' }} />
      </div>
      <div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-vui-text-subtle">Image</p>
        <SampleAttachment file={{ variant: 'image', src: '/examples/previews/dashboard.webp', fileName: 'dashboard.webp' }} />
      </div>
      <div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-vui-text-subtle">Video</p>
        <ChatAttachment variant="video" fileName="demo-recording.mp4" fileSize="18.7 MB" />
      </div>
      <div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-vui-text-subtle">Audio</p>
        <ChatAttachment variant="audio" fileName="voice-note.m4a" fileSize="1.2 MB" />
      </div>
    </div>
  )
}

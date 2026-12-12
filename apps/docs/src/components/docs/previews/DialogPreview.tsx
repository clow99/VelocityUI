'use client'

import { useState } from 'react'
import { Button, Dialog } from '@velocityuikit/velocityui'
import type { playgroundProps } from '@/lib/playgrounds'

export function DialogPreview(props: ReturnType<typeof playgroundProps>['dialog']) {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open dialog</Button>
      <Dialog open={open} onClose={close} {...props}>
        <Dialog.Body>Delete this project and its files?</Dialog.Body>
        <Dialog.Footer>
          <Button variant="ghost" onClick={close}>Cancel</Button>
          <Button variant="danger" onClick={close}>Delete</Button>
        </Dialog.Footer>
      </Dialog>
    </>
  )
}


'use client'

import { useState } from 'react'
import { Button } from '@velocityuikit/velocityui'
import { Icon } from '@/components/Icon'
import type { playgroundProps } from '@/lib/playgrounds'

export function ButtonPlayground(props: ReturnType<typeof playgroundProps>['button']) {
  const [clicks, setClicks] = useState(0)
  return (
    <>
      <Button {...props} onClick={() => setClicks(count => count + 1)}>Continue</Button>
      <span role="status" className="text-xs text-vui-text-muted">
        {props.loading ? 'Loading' : props.disabled ? 'Disabled' : clicks
          ? `Clicked ${clicks} time${clicks === 1 ? '' : 's'}`
          : 'Click to test'}
      </span>
    </>
  )
}

export function ButtonRecipes() {
  const [saved, setSaved] = useState(false)
  const [pinned, setPinned] = useState(false)
  return (
    <div className='button-recipes'>
      <section className='button-recipe'>
        <span>Save confirmation</span>
        <div>
          <Button
            type='button'
            leftIcon={<Icon name={saved ? 'check' : 'plus'} size={16} />}
            onClick={() => setSaved(true)}
          >
            {saved ? 'Draft saved' : 'Save draft'}
          </Button>
          <Button
            type='button'
            variant='outline'
            onClick={() => setSaved(false)}
          >
            Reset
          </Button>
        </div>
      </section>
      <section className='button-recipe'>
        <span>Development preview · soft and iconOnly</span>
        <div>
          <Button
            type='button'
            variant='soft'
            leftIcon={<Icon name='layers' size={16} />}
            onClick={() => setPinned(!pinned)}
          >
            {pinned ? 'In your collection' : 'Add to collection'}
          </Button>
          <Button
            type='button'
            variant='outline'
            iconOnly
            aria-label='Pin component'
            aria-pressed={pinned}
            onClick={() => setPinned(!pinned)}
          >
            <Icon name={pinned ? 'check' : 'plus'} size={18} />
          </Button>
        </div>
      </section>
    </div>
  )
}

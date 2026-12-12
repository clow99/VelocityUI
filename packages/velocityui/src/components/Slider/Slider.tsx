'use client'

import React, { useId } from 'react'
import styles from './Slider.module.css'

export type SliderSize = 'sm' | 'md' | 'lg'

export interface SliderProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'size' | 'onChange'> {
  min?: number
  max?: number
  step?: number
  value?: number
  onChange?: (value: number) => void
  label?: string
  showValue?: boolean
  size?: SliderSize
}

export const Slider: React.FC<SliderProps> = ({
  min = 0,
  max = 100,
  step = 1,
  value,
  defaultValue,
  onChange,
  label,
  showValue = false,
  size = 'md',
  disabled,
  className,
  id: idProp,
  ...props
}) => {
  const generatedId = useId()
  const id = idProp ?? generatedId
  const input = React.useRef<HTMLInputElement>(null)
  const [localValue, setLocalValue] = React.useState(() => Number(defaultValue ?? (min + max) / 2))
  const current = Math.max(min, Math.min(max, value ?? localValue))
  const percent = max > min ? ((current - min) / (max - min)) * 100 : 0

  React.useEffect(() => {
    const control = input.current
    if (!control || value !== undefined) return
    // Native range inputs also snap their initial and reset values to the step.
    const sync = () => setLocalValue(control.valueAsNumber)
    sync()
    const form = control.form
    const reset = () => queueMicrotask(sync)
    form?.addEventListener('reset', reset)
    return () => form?.removeEventListener('reset', reset)
  }, [min, max, step, value, defaultValue, props.form])

  return (
    <div className={[styles.wrapper, disabled ? styles.wrapperDisabled : '', className ?? ''].filter(Boolean).join(' ')}>
      {(label || showValue) && (
        <div className={styles.labelRow}>
          {label && (
            <label htmlFor={id} className={styles.label}>
              {label}
            </label>
          )}
          {showValue && (
            <span className={styles.valueDisplay}>{current}</span>
          )}
        </div>
      )}
      <div className={[styles.trackWrapper, styles[size]].filter(Boolean).join(' ')}>
        <div className={styles.trackBg} />
        <div className={styles.trackFill} style={{ width: `${percent}%` }} />
        <input
          ref={input}
          id={id}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          defaultValue={value === undefined ? defaultValue : undefined}
          disabled={disabled}
          onChange={(e) => {
            const next = e.target.valueAsNumber
            if (value === undefined) setLocalValue(next)
            onChange?.(next)
          }}
          className={styles.input}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={current}
          {...props}
        />
      </div>
    </div>
  )
}

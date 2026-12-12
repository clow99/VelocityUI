import React, { useState } from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { ChatInput, ChatList, ChatWindow, Checkbox, Switch, Tabs, Dialog, Input, Progress, Select, Slider, Stepper, Table, Textarea, ToastProvider, useToast } from '../src'
import { renderToString } from 'react-dom/server'

describe('component composition and keyboard behavior', () => {
  it('marks the current step even when the labels are visually hidden', () => {
    render(<Stepper variant="compact" currentStep={2} steps={[{ label: 'Start' }, { label: 'End' }]} />)
    expect(screen.getByRole('listitem', { name: 'End' })).toHaveAttribute('aria-current', 'step')
  })

  it('lets keyboard users select conversations from a single tab stop', () => {
    const select = vi.fn()
    render(<ChatList activeId="a" conversations={[{ id: 'a', name: 'Alice' }, { id: 'b', name: 'Bob' }]} onSelect={select} />)
    const [alice, bob] = screen.getAllByRole('option')
    expect(bob.tabIndex).toBe(-1)
    fireEvent.keyDown(alice, { key: 'ArrowDown' })
    expect(bob).toHaveFocus()
    expect(select).toHaveBeenCalledWith('b')
    fireEvent.keyDown(bob, { key: 'Home' })
    expect(alice).toHaveFocus()
  })

  it('supports a standalone chat composer, attachment action and composed input', () => {
    const send = vi.fn()
    const attach = vi.fn()
    render(<ChatInput onSend={send} onAttach={attach} />)
    const input = screen.getByRole('textbox')
    const button = screen.getByRole('button', { name: 'Send message' })
    expect(button).toBeDisabled()
    fireEvent.click(screen.getByRole('button', { name: 'Attach file' }))
    expect(attach).toHaveBeenCalledOnce()
    fireEvent.change(input, { target: { value: ' Hello ' } })
    fireEvent.keyDown(input, { key: 'Enter', isComposing: true })
    fireEvent.keyDown(input, { key: 'Enter', shiftKey: true })
    expect(send).not.toHaveBeenCalled()
    fireEvent.click(button)
    expect(send).toHaveBeenCalledWith('Hello')
    expect(input).toHaveValue('')
    expect(input).toHaveFocus()
    expect(button).toBeDisabled()
  })

  it('keeps an enabled tab and its panel reachable when items change', () => {
    const items = [
      { value: 'first', label: 'First', children: 'Overview' },
      { value: 'last', label: 'Last', children: 'Billing' },
    ]
    const { rerender } = render(<Tabs items={items} defaultValue="last" />)
    rerender(<Tabs items={[items[0], { ...items[1], disabled: true }]} />)
    expect(screen.getByRole('tab', { selected: true })).toHaveTextContent('First')
    expect(screen.getByRole('tabpanel')).toHaveAttribute('tabindex', '0')
    rerender(<Tabs items={[]} />)
    expect(screen.queryByRole('tabpanel')).toBeNull()
    rerender(<Tabs items={[items[0]]} />)
    expect(screen.getByRole('tab')).toHaveAttribute('tabindex', '0')
  })

  it('finds enabled options by prefix and handles a shortened list while open', () => {
    const options = [
      { value: 'a', label: 'Apple' }, { value: 'b', label: 'Banana', disabled: true },
      { value: 'c', label: 'Berry' }, { value: 'd', label: 'Bread' },
    ]
    const { rerender } = render(<Select label="Food" options={options} />)
    const control = screen.getByRole('combobox')
    const active = () => document.getElementById(control.getAttribute('aria-activedescendant')!)
    fireEvent.keyDown(control, { key: 'b' })
    expect(active()).toHaveTextContent('Berry')
    fireEvent.keyDown(control, { key: 'r' })
    expect(active()).toHaveTextContent('Bread')
    expect(control).toHaveTextContent('Apple')
    fireEvent.keyDown(control, { key: 'Enter' })
    expect(control).toHaveTextContent('Bread')
    fireEvent.click(control)
    rerender(<Select label="Food" options={options.slice(0, 2)} />)
    expect(active()).toHaveTextContent('Apple')
    fireEvent.keyDown(control, { key: 'Enter' })
    expect(screen.queryByRole('listbox')).toBeNull()
  })

  it('uses option text as the native value when a select item omits value', () => {
    render(<Select label="Zone"><option>Eastern</option><option>Pacific</option></Select>)
    const control = screen.getByRole('combobox')
    expect(control).toHaveTextContent('Eastern')
    fireEvent.click(control)
    fireEvent.click(screen.getByRole('option', { name: 'Pacific' }))
    expect(control).toHaveTextContent('Pacific')
  })

  it('synchronizes the native range, value and fill after changes and form reset', async () => {
    render(<form><Slider label="Volume" defaultValue={25} showValue /></form>)
    const slider = screen.getByRole('slider') as HTMLInputElement
    expect(slider).toHaveAttribute('aria-valuenow', '25')
    fireEvent.change(slider, { target: { value: '75' } })
    expect(screen.getByText('75')).toBeVisible()
    expect(slider.previousElementSibling).toHaveStyle({ width: '75%' })
    slider.form!.reset()
    await waitFor(() => expect(slider).toHaveAttribute('aria-valuenow', '25'))
    expect(screen.getByText('25')).toBeVisible()
  })

  it('labels the progressbar itself and clamps invalid values', () => {
    render(<Progress value={NaN} aria-label="Storage" showValue />)
    expect(screen.getByRole('progressbar', { name: 'Storage' })).toHaveAttribute('aria-valuenow', '0')
    expect(screen.getByText('0%')).toBeVisible()
  })

  it('keeps row identity after sorting and supports row headers and an empty state', () => {
    const props = {
      'aria-label': 'Orders',
      columns: [{ key: 'id', header: 'Order', rowHeader: true }],
      getRowKey: (row: { id: string }) => row.id,
      emptyMessage: 'No matching orders',
    }
    const rows = [{ id: 'A' }, { id: 'B' }]
    const { rerender } = render(<Table {...props} data={rows} />)
    expect(screen.getByRole('table', { name: 'Orders' })).toBeVisible()
    const first = screen.getByRole('rowheader', { name: 'A' })
    rerender(<Table {...props} data={[...rows].reverse()} />)
    expect(screen.getAllByRole('rowheader')[1]).toBe(first)
    rerender(<Table {...props} data={[]} />)
    expect(screen.getByText('No matching orders')).toBeVisible()
  })

  it('lets readers scroll back in chat until they return to the bottom', () => {
    const { rerender } = render(<ChatWindow>First</ChatWindow>)
    const messages = screen.getByText('First')
    Object.defineProperties(messages, { scrollHeight: { value: 500 }, clientHeight: { value: 200 } })
    fireEvent.scroll(messages, { target: { scrollTop: 60 } })
    rerender(<ChatWindow>Next</ChatWindow>)
    expect(messages.scrollTop).toBe(60)
    fireEvent.scroll(messages, { target: { scrollTop: 300 } })
    rerender(<ChatWindow>Last</ChatWindow>)
    expect(messages.scrollTop).toBe(500)
  })

  it('server-renders toasts without a portal and supports dismissal after mounting', () => {
    function Trigger() {
      const { addToast } = useToast()
      return <button onClick={() => addToast({ message: 'Saved', duration: 0 })}>Notify</button>
    }
    expect(
      renderToString(
        <ToastProvider>
          <Trigger />
        </ToastProvider>,
      ),
    ).toContain('Notify')
    render(
      <ToastProvider>
        <Trigger />
      </ToastProvider>,
    )
    fireEvent.click(screen.getByRole('button', { name: 'Notify' }))
    expect(screen.getByRole('alert')).toHaveTextContent('Saved')
    fireEvent.click(screen.getByRole('button', { name: 'Dismiss notification' }))
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })
  it('keeps repeated input and textarea labels unique and describes the visible error', () => {
    render(
      <>
        <Input label="Email" />
        <Input label="Email" error="Check your email" hint="Hidden hint" />
        <Textarea label="Notes" />
        <Textarea label="Notes" />
      </>,
    )
    const inputs = screen.getAllByRole('textbox')
    expect(new Set(inputs.map((input) => input.id)).size).toBe(4)
    expect(inputs[1]).toHaveAccessibleDescription('Check your email')
  })
  it('keeps repeated checkbox labels associated with their own input', () => {
    render(
      <>
        <Checkbox label="Updates" />
        <Checkbox label="Updates" />
      </>,
    )
    const inputs = screen.getAllByRole('checkbox')
    const labels = screen.getAllByText('Updates')
    expect(inputs[0].id).not.toBe(inputs[1].id)
    fireEvent.click(labels[1])
    expect(inputs[0]).not.toBeChecked()
    expect(inputs[1]).toBeChecked()
  })

  it('gives repeated switches unique labels and description targets', () => {
    render(
      <>
        <Switch label="Notifications" description="First" />
        <Switch label="Notifications" description="Second" />
      </>,
    )
    const inputs = screen.getAllByRole('switch')
    expect(inputs[0].id).not.toBe(inputs[1].id)
    expect(inputs[0]).toHaveAccessibleDescription('First')
    expect(inputs[1]).toHaveAccessibleDescription('Second')
  })

  it('isolates tab panel relationships and handles values containing quotes', () => {
    const items = [
      { value: 'one', label: 'One', children: 'First' },
      { value: 'two"quoted', label: 'Two', children: 'Second' },
    ]
    render(
      <>
        <Tabs items={items} />
        <Tabs items={items} />
      </>,
    )
    const tabs = screen.getAllByRole('tab')
    expect(new Set(tabs.map((tab) => tab.id)).size).toBe(4)
    fireEvent.keyDown(tabs[0], { key: 'ArrowRight' })
    expect(tabs[1]).toHaveFocus()
    expect(tabs[1]).toHaveAttribute('aria-selected', 'true')
    expect(tabs[2]).toHaveAttribute('aria-selected', 'true')
    expect(document.getElementById(tabs[1].getAttribute('aria-controls')!)).toHaveTextContent(
      'Second',
    )
  })

  it('starts on an enabled tab', () => {
    render(
      <Tabs
        items={[
          { value: 'disabled', label: 'Disabled', disabled: true, children: 'Hidden' },
          { value: 'enabled', label: 'Enabled', children: 'Visible' },
        ]}
      />,
    )
    expect(screen.getByRole('tab', { name: 'Enabled' })).toHaveAttribute('aria-selected', 'true')
  })

  it('preserves dialog focus during parent updates and restores the trigger on close', async () => {
    function Harness() {
      const [open, setOpen] = useState(false)
      const [count, setCount] = useState(0)
      return (
        <>
          <button onClick={() => setOpen(true)}>Open</button>
          <Dialog open={open} onClose={() => setOpen(false)} title="Edit">
            <button onClick={() => setCount(count + 1)}>Count {count}</button>
            <button>Keep focus</button>
          </Dialog>
        </>
      )
    }
    render(<Harness />)
    const trigger = screen.getByRole('button', { name: 'Open' })
    trigger.focus()
    fireEvent.click(trigger)
    await waitFor(() => expect(screen.getByRole('button', { name: 'Count 0' })).toHaveFocus())
    const focused = screen.getByRole('button', { name: 'Keep focus' })
    focused.focus()
    fireEvent.click(screen.getByRole('button', { name: 'Count 0' }))
    expect(focused).toHaveFocus()
    expect(screen.getByRole('dialog')).toHaveAttribute('aria-modal', 'true')
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(trigger).toHaveFocus()
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })
})

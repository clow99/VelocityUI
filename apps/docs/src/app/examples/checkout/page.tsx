'use client'

import { Button, Card, Divider, Input, RadioGroup, Select, Stepper, Title } from '@velocityuikit/velocityui'
import { useRef, useState } from 'react'
import { Icon } from '@/components/Icon'

const steps = [{ label: 'Shipping' }, { label: 'Payment' }, { label: 'Review' }]
const cart = [
  { name: 'Wireless Headphones', qty: 1, price: 8999 },
  { name: 'USB-C Hub', qty: 2, price: 4900 },
  { name: 'Desk Mat XL', qty: 1, price: 3499 },
]
const delivery = [
  { value: 'standard', label: 'Standard (5–7 days)', price: 0 },
  { value: 'express', label: 'Express (2–3 days)', price: 999 },
  { value: 'overnight', label: 'Overnight', price: 2499 },
]
const methods = [
  { value: 'card', label: 'Credit / Debit card' },
  { value: 'paypal', label: 'PayPal' },
  { value: 'apple', label: 'Apple Pay' },
]
const sample = {
  first: 'Maya', last: 'Chen', email: 'maya@example.com', address: '24 Sample Street',
  city: 'Toronto', postal: 'M5V 2T6', country: 'Canada',
}
const empty = { first: '', last: '', email: '', address: '', city: '', postal: '', country: 'United States' }
const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0)
const tax = Math.round(subtotal * 0.08)
const dollars = (cents: number) => '$' + (cents / 100).toFixed(2)

export default function CheckoutExamplePage() {
  const [step, setStep] = useState(1)
  const [address, setAddress] = useState(empty)
  const [shipping, setShipping] = useState(delivery[0])
  const [payment, setPayment] = useState(methods[0])
  const heading = useRef<HTMLHeadingElement>(null)
  const total = subtotal + tax + shipping.price

  function go(next: number) {
    setStep(next)
    requestAnimationFrame(() => heading.current?.focus())
  }

  const field = (key: keyof typeof address, label: string) => (
    <Input label={label} type={key === 'email' ? 'email' : 'text'} fullWidth required
      placeholder={sample[key]} value={address[key]}
      onChange={event => setAddress({ ...address, [key]: event.target.value })} />
  )

  return (
    <div className="flex flex-col gap-6">
      <div>
        <Title as="h1" size="xl">Checkout</Title>
        <p className="mt-2 text-vui-text-muted">Choose a delivery speed and see your order total update.</p>
      </div>
      {step === 4 ? (
        <Card className="mx-auto w-full max-w-lg">
          <Card.Body>
            <div className="flex flex-col items-center gap-4 py-8 text-center">
              <span className="rounded-full bg-vui-primary-soft p-3 text-vui-primary"><Icon name="check" size={28} /></span>
              <h2 className="text-xl font-semibold" tabIndex={-1} ref={heading}>Demo complete</h2>
              <p>Order #5092 · {dollars(total)}</p>
              <p className="text-sm text-vui-text-muted">No order, payment or confirmation email was created.</p>
              <Button variant="outline" onClick={() => {
                setAddress(empty)
                setShipping(delivery[0])
                setPayment(methods[0])
                go(1)
              }}>Start over</Button>
            </div>
          </Card.Body>
        </Card>
      ) : (
        <div className="grid items-start gap-6 lg:grid-cols-[1.6fr_1fr]">
          <Card>
            <Card.Body>
              <Stepper steps={steps} currentStep={step} />
              <form autoComplete="off" className="mt-7 flex flex-col gap-5"
                onSubmit={event => { event.preventDefault(); go(step + 1) }}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 ref={heading} tabIndex={-1} className="text-lg font-semibold">
                    {['Delivery address', 'Payment method', 'Review your order'][step - 1]}
                  </h2>
                  {step === 1 && <Button variant="outline" type="button" size="sm" onClick={() => setAddress(sample)}>Fill sample details</Button>}
                </div>
                {step === 1 && (
                  <>
                    <div className="grid gap-4 sm:grid-cols-2">
                      {field('first', 'First name')}{field('last', 'Last name')}
                    </div>
                    {field('email', 'Email')}
                    {field('address', 'Address')}
                    <div className="grid gap-4 sm:grid-cols-2">
                      {field('city', 'City')}{field('postal', 'Postal / ZIP code')}
                    </div>
                    <Select label="Country" fullWidth required value={address.country}
                      onChange={event => setAddress({ ...address, country: event.target.value })}>
                      <option>United States</option><option>Canada</option><option>United Kingdom</option><option>Australia</option>
                    </Select>
                    <RadioGroup name="shipping-method" label="Shipping method" value={shipping.value}
                      onChange={value => setShipping(delivery.find(option => option.value === value)!)}
                      options={delivery.map(option => ({
                        value: option.value, label: option.label + ' · ' + (option.price ? dollars(option.price) : 'Free'),
                      }))} />
                  </>
                )}
                {step === 2 && (
                  <>
                    <RadioGroup name="payment-method" label="Pay with" value={payment.value}
                      options={methods} onChange={value => setPayment(methods.find(option => option.value === value)!)} />
                    {payment.value === 'card' ? (
                      <>
                        <Input label="Demo cardholder name" value="Demo User" readOnly fullWidth />
                        <Input label="Demo card number" value="0000 0000 0000 0000" readOnly fullWidth />
                        <div className="grid gap-4 sm:grid-cols-2">
                          <Input label="Demo expiry date" value="12 / 99" readOnly fullWidth />
                          <Input label="Demo CVC" value="000" readOnly fullWidth />
                        </div>
                      </>
                    ) : <p className="text-sm text-vui-text-muted">{payment.label} is simulated. You can continue without signing in.</p>}
                  </>
                )}
                {step === 3 && (
                  <div className="flex flex-col gap-3 break-words text-sm">
                    <p><strong>{address.first} {address.last}</strong><br />{address.email}</p>
                    <p>{address.address}<br />{address.city}, {address.postal}<br />{address.country}</p>
                    <p>{shipping.label} · {payment.label}</p>
                    <Button variant="outline" type="button" size="sm" onClick={() => go(1)}>Edit delivery</Button>
                  </div>
                )}
                <div className="flex flex-wrap justify-end gap-3">
                  {step > 1 && <Button variant="outline" type="button" onClick={() => go(step - 1)}>Back</Button>}
                  <Button type="submit">
                    {step === 1 ? 'Continue to Payment' : step === 2 ? 'Review Order' : 'Simulate order · ' + dollars(total)}
                  </Button>
                </div>
              </form>
            </Card.Body>
          </Card>
          <Card className="lg:sticky lg:top-28">
            <Card.Header><h2 className="font-semibold">Order summary</h2></Card.Header>
            <Card.Body>
              <div className="flex flex-col gap-4 text-sm tabular-nums">
                {cart.map(item => (
                  <p key={item.name} className="flex justify-between gap-3">
                    <span>{item.name} × {item.qty}</span>
                    <span>{dollars(item.price * item.qty)}</span>
                  </p>
                ))}
                <Divider />
                <p className="flex justify-between">Subtotal <span>{dollars(subtotal)}</span></p>
                <p className="flex justify-between">Shipping <span>{shipping.price ? dollars(shipping.price) : 'Free'}</span></p>
                <p className="flex justify-between">Tax (8%) <span>{dollars(tax)}</span></p>
                <Divider />
                <p className="flex justify-between text-lg font-semibold" aria-live="polite" aria-atomic="true">
                  Total <span>{dollars(total)}</span>
                </p>
              </div>
            </Card.Body>
          </Card>
        </div>
      )}
    </div>
  )
}


import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-06-20',
})

export async function POST(req: NextRequest) {
  try {
    const { items, form } = await req.json()

    const line_items: Stripe.Checkout.SessionCreateParams.LineItem[] = items.map(
      (item: any) => ({
        price_data: {
          currency: 'eur',
          product_data: {
            name: item.product.name,
            description: `${item.product.brand} · ${item.product.pages.toLocaleString()} pagine · Colore: ${item.product.color}`,
            metadata: {
              productId: item.product.id,
              modelCode: item.product.modelCode,
              asin: item.product.asin,
            },
          },
          unit_amount: Math.round(item.product.price * 100),
        },
        quantity: item.quantity,
      })
    )

    // Add shipping if under threshold
    const subtotal = items.reduce((s: number, i: any) => s + i.product.price * i.quantity, 0)
    if (subtotal < 80) {
      line_items.push({
        price_data: {
          currency: 'eur',
          product_data: { name: 'Spedizione Standard (GLS/SDA)' },
          unit_amount: 690,
        },
        quantity: 1,
      })
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card', 'paypal'],
      line_items,
      mode: 'payment',
      success_url: `${process.env.NEXT_PUBLIC_URL}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_URL}/checkout`,
      customer_email: form.email,
      metadata: {
        firstName: form.firstName,
        lastName: form.lastName,
        company: form.company || '',
        vatNumber: form.vatNumber || '',
        isB2B: form.isB2B ? 'true' : 'false',
        phone: form.phone,
      },
      shipping_address_collection: {
        allowed_countries: ['IT', 'DE', 'FR', 'ES', 'GB'],
      },
      invoice_creation: {
        enabled: true,
      },
      locale: 'it',
      custom_text: {
        submit: {
          message: 'Consegna in 24/48h. Tutti i prodotti sono 100% originali HP e Brother.',
        },
      },
    })

    return NextResponse.json({ url: session.url })
  } catch (error: any) {
    console.error('Stripe error:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}

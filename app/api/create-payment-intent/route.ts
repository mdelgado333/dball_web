import { NextRequest, NextResponse } from "next/server"
import Stripe from "stripe";

// Vert coaching is no longer sold on the web (see next.config.ts): refuse to
// create any payment, so nobody can pay for a program we don't deliver.
const PAYMENTS_OPEN = false;

export async function POST(request: NextRequest) {
    if (!PAYMENTS_OPEN) {
        return NextResponse.json({ error: "Payments are closed" }, { status: 410 });
    }

    const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
    if (!stripeSecretKey) {
        throw new Error("STRIPE_SECRET_KEY is not defined");
    }
    const stripe = new Stripe(stripeSecretKey);
    
    try {

        const { amount } = await request.json()

        const paymentIntent = await stripe.paymentIntents.create({
            amount: amount,
            currency: "eur",
            automatic_payment_methods: {enabled: true}
        })

        return NextResponse.json({ clientSecret: paymentIntent.client_secret })

    } catch (error) {
        console.error("Internal Error:", error)
        return NextResponse.json(
            { error: `Internal Server Error ${error}` },
            { status: 500 }
        )
    }
}
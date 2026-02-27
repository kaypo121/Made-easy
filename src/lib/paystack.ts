const PAYSTACK_SECRET_KEY = process.env.PAYSTACK_SECRET_KEY!;
const PAYSTACK_PUBLIC_KEY = process.env.PAYSTACK_PUBLIC_KEY!;

export interface PaystackInitializeResponse {
    status: boolean;
    message: string;
    data: {
        authorization_url: string;
        access_code: string;
        reference: string;
    };
}

export interface PaystackVerifyResponse {
    status: boolean;
    message: string;
    data: {
        id: number;
        status: 'success' | 'failed' | 'abandoned';
        reference: string;
        amount: number;
        currency: string;
        customer: {
            email: string;
        };
        metadata?: Record<string, any>;
    };
}

// Initialize Paystack transaction
export async function initializePayment(
    email: string,
    amount: number, // in GHS
    callbackUrl?: string,
    metadata: Record<string, any> = {}
): Promise<PaystackInitializeResponse> {
    const response = await fetch('https://api.paystack.co/transaction/initialize', {
        method: 'POST',
        headers: {
            Authorization: `Bearer ${PAYSTACK_SECRET_KEY}`,
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            email,
            amount: amount * 100, // Convert to pesewas
            currency: 'GHS',
            callback_url: callbackUrl || `${process.env.NEXT_PUBLIC_APP_URL}/checkout/verify`,
            metadata,
        }),
    });

    return response.json();
}

// Verify Paystack transaction
export async function verifyPayment(reference: string): Promise<PaystackVerifyResponse> {
    const response = await fetch(`https://api.paystack.co/transaction/verify/${reference}`, {
        method: 'GET',
        headers: {
            Authorization: `Bearer ${PAYSTACK_SECRET_KEY}`,
            'Content-Type': 'application/json',
        },
    });

    return response.json();
}

// Get Paystack public key for frontend
export function getPaystackPublicKey(): string {
    return PAYSTACK_PUBLIC_KEY;
}

import { NextRequest, NextResponse } from 'next/server';
import { createBookingEnquiry } from '@/lib/store';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, eventType, date, location, budgetRange, message } = body;

    if (!name || typeof name !== 'string' || name.trim().length < 2) {
      return NextResponse.json(
        { success: false, error: 'Please enter your name or organization.' },
        { status: 400 }
      );
    }

    if (!email || typeof email !== 'string' || !email.includes('@')) {
      return NextResponse.json(
        { success: false, error: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    if (!message || typeof message !== 'string' || message.trim().length < 10) {
      return NextResponse.json(
        { success: false, error: 'Please provide details about your proposed event or inquiry.' },
        { status: 400 }
      );
    }

    const newBooking = createBookingEnquiry({
      name: name.trim(),
      email: email.trim(),
      eventType: eventType || 'concert',
      date: date || undefined,
      location: location || 'TBD',
      budgetRange: budgetRange || undefined,
      message: message.trim()
    });

    return NextResponse.json({
      success: true,
      bookingId: newBooking.id,
      message: 'Your booking enquiry has been received and logged in the artist management system.'
    });
  } catch {
    return NextResponse.json(
      { success: false, error: 'Server error processing enquiry.' },
      { status: 500 }
    );
  }
}

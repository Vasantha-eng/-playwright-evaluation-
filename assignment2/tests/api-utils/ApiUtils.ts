import { APIRequestContext } from '@playwright/test';

export interface BookingDates {
  checkin: string;
  checkout: string;
}

export interface BookingPayload {
  firstname: string;
  lastname: string;
  totalprice: number;
  depositpaid: boolean;
  bookingdates: BookingDates;
  additionalneeds: string;
}

export interface AuthResponse {
  token: string;
}

export interface CreateBookingResponse {
  bookingid: number;
  booking: BookingPayload;
}

export const BOOKING_PAYLOAD: BookingPayload = {
  firstname: 'Jim',
  lastname: 'Brown',
  totalprice: 111,
  depositpaid: true,
  bookingdates: {
    checkin: '2026-07-01',
    checkout: '2026-07-10',
  },
  additionalneeds: 'Breakfast',
};

export class ApiUtils {
  private readonly request: APIRequestContext;

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  public async getToken(): Promise<string> {
    const response = await this.request.post('/auth', {
      data: { username: 'admin', password: 'password123' },
    });
    const body: AuthResponse = await response.json();
    return body.token;
  }

  public async createBooking(): Promise<{ token: string; bookingId: number }> {
    const token: string = await this.getToken();
    const response = await this.request.post('/booking', {
      data: BOOKING_PAYLOAD,
    });
    const body: CreateBookingResponse = await response.json();
    return { token, bookingId: body.bookingid };
  }
}

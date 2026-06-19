import { test, expect } from '@playwright/test';
import { ApiUtils, BOOKING_PAYLOAD, BookingPayload } from './api-utils/ApiUtils';

let bookingId: number;
let token: string;

test.beforeAll(async ({ request }) => {
  const apiUtils: ApiUtils = new ApiUtils(request);
  const result: { token: string; bookingId: number } = await apiUtils.createBooking();
  bookingId = result.bookingId;
  token = result.token;
});

test('get booking returns matching firstname and lastname @api', async ({ request }) => {
  const response = await request.get(`/booking/${bookingId}`);
  const body: BookingPayload = await response.json();

  expect(body.firstname).toBe(BOOKING_PAYLOAD.firstname);
  expect(body.lastname).toBe(BOOKING_PAYLOAD.lastname);
});

test('booking page body contains firstname after injecting auth token @web', async ({ page }) => {
  await page.addInitScript((authToken: string) => {
    window.localStorage.setItem('token', authToken);
  }, token);

  await page.route(`**/booking/${bookingId}`, async (route) => {
    await route.continue({ headers: { ...route.request().headers(), accept: 'application/json' } });
  });
  await page.goto(`/booking/${bookingId}`);

  const bodyText: string = await page.locator('body').textContent() ?? '';
  expect(bodyText).toContain(BOOKING_PAYLOAD.firstname);
});

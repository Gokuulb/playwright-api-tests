import { test, expect } from '@playwright/test';

const booking = {
  firstname: 'Test',
  lastname: 'User',
  totalprice: 150,
  depositpaid: true,
  bookingdates: { checkin: '2027-01-10', checkout: '2027-01-12' },
  additionalneeds: 'Breakfast',
};

test('create a booking and read it back', async ({ request }) => {
  const created = await request.post('/booking', { data: booking });
  expect(created.ok()).toBeTruthy();
  const { bookingid } = await created.json();

  const fetched = await request.get(`/booking/${bookingid}`);
  expect(fetched.status()).toBe(200);
  expect(await fetched.json()).toMatchObject(booking);
});

test('unknown booking returns 404', async ({ request }) => {
  const response = await request.get('/booking/999999999');
  expect(response.status()).toBe(404);
});

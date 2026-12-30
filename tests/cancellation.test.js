import assert from 'node:assert/strict';
import {after, before, test} from 'node:test';
import {startTestServer} from './support/app-server.js';

let app;
before(async () => { app = await startTestServer(); });
after(async () => { await app.stop(); });

function localDate(offset) {
  const day = new Date();
  day.setDate(day.getDate() + offset);
  return [day.getFullYear(), day.getMonth() + 1, day.getDate()]
    .map(value => String(value).padStart(2, '0')).join('-');
}

async function book(title, options) {
  assert.equal((await app.book({title, ...options})).status, 201);
  return (await app.listBookings()).filter(item => item.title === title);
}

const cancel = (id, scope = 'single') =>
  app.api(`/api/bookings/${id}/cancel`, 'PATCH', {scope});

async function checkSingle(options, expectedCode, expectedStatus) {
  const [booking] = await book(options.title, options);
  const response = await cancel(booking.id);
  const saved = (await app.listBookings()).find(item => item.id === booking.id);
  assert.deepEqual([response.status, saved.status], [expectedCode, expectedStatus]);
}

test('hủy được lịch ngày mai', async () => {
  await checkSingle({title: 'Ngày mai', date: localDate(1)}, 200, 'cancelled');
});

test('từ chối hủy lịch hôm qua và giữ Đã đặt', async () => {
  await checkSingle({title: 'Hôm qua', date: localDate(-1)}, 409, 'booked');
});

test('từ chối ngay trong phút bắt đầu theo giờ máy chủ', async () => {
  const startTime = new Date().toTimeString().slice(0, 5);
  await checkSingle({title: 'Đang họp', date: localDate(0), startTime, endTime: '23:59:59'}, 409, 'booked');
});

test('hủy các buổi còn lại bỏ qua buổi đã qua trong chuỗi', async () => {
  const [past, next, last] = await book('Giao ban', {date: localDate(-2), repeatWeekly: true, weeks: 3});
  const result = await cancel(past.id, 'following');
  assert.equal(result.status, 200);
  const series = (await app.listBookings()).filter(item => item.seriesId === past.seriesId);
  assert.deepEqual(series.map(item => item.status), ['booked', 'cancelled', 'cancelled']);
  assert.deepEqual(result.body.cancelledIds, [next.id, last.id]);
});

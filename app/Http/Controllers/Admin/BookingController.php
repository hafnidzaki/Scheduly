<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class BookingController extends Controller
{
    public function index(Request $request): Response
    {
        $rawDate = $request->query('date');
        $date = is_string($rawDate)
            && preg_match('/^\d{4}-\d{2}-\d{2}$/', $rawDate) === 1
            && checkdate((int) substr($rawDate, 5, 2), (int) substr($rawDate, 8, 2), (int) substr($rawDate, 0, 4))
                ? $rawDate
                : '';

        return Inertia::render('Admin/Bookings/Index', [
            'bookings' => Booking::query()
                ->with(['user:id,name,email', 'room:id,name'])
                ->when($date !== '', fn ($q) => $q->whereDate('booking_date', $date))
                ->orderByDesc('booking_date')
                ->orderByDesc('start_time')
                ->paginate(15)
                ->withQueryString(),
            'filters' => [
                'date' => $date,
            ],
        ]);
    }

    public function cancel(Booking $booking): RedirectResponse
    {
        abort_unless(in_array($booking->status, ['pending', 'approved'], true), 409);

        $booking->update(['status' => 'cancelled']);

        return back()->with('success', 'Peminjaman berhasil dibatalkan.');
    }
}
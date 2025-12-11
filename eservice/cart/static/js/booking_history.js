// static/js/booking_history.js
function getCookie(name) {
  // simple CSRF cookie reader
  const match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
  if (match) return decodeURIComponent(match[2]);
  return null;
}

async function cancelBookingAjax(bookingId, element) {
  if (!confirm("Are you sure you want to cancel this booking?")) return;

  const csrftoken = getCookie('csrftoken');

  try {
    const resp = await fetch(`/cart/history/${bookingId}/cancel/`, {
      method: 'POST',
      headers: {
        'X-CSRFToken': csrftoken,
        'Accept': 'application/json',
      }
    });

    const data = await resp.json();
    if (resp.ok && data.ok) {
      // remove/hide the booking card or update status text
      const card = element.closest('.booking-card');
      if (card) {
        card.querySelector('.status').textContent = 'Cancelled';
        card.style.opacity = '0.6';
        // optionally hide Cancel button
        const cancelBtn = card.querySelector('.cancel-btn');
        if (cancelBtn) cancelBtn.remove();
      }
      alert(data.message || "Cancelled");
    } else {
      alert(data.message || "Could not cancel booking.");
    }
  } catch (err) {
    console.error(err);
    alert("Request failed");
  }
}


function deleteBooking(bookingId) {
    if (confirm("Are you sure you want to delete this booking permanently?")) {
        window.location.href = `/cart/delete-booking/${bookingId}/`;
    }
}

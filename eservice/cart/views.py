from django.shortcuts import render, redirect, get_object_or_404
from django.contrib.auth.decorators import login_required
from .models import Cart, CartItem
from django.contrib import messages
from .models import Cart, CartItem
from services.models import SubService
from django.urls import reverse
from django.views.decorators.http import require_POST
from django.db import transaction
from .models import Booking


def notifications(request):
    return render(request, "notify/notifications.html")

@login_required
def cart_summary(request):
    # Every user has one cart (create if not exists)
    cart, created = Cart.objects.get_or_create(user=request.user)

    items = cart.items.all()
    total = sum(item.total_price for item in items)
    cart_count = sum(item.quantity for item in items)

    return render(request, "cart/cart_summary.html", {
        "cart": cart,
        "items": items,
        "total": total
    })


@login_required
def add_to_cart(request, sub_id):
    subservice = get_object_or_404(SubService, id=sub_id)

    cart, cart_created = Cart.objects.get_or_create(user=request.user)

    item, item_created = CartItem.objects.get_or_create(
        cart=cart,
        subservice=subservice
    )

    if not item_created:
        item.quantity += 1
        item.save()

    return redirect("cart:cart_summary")



@login_required
def increase_quantity(request, item_id):
    cart, created = Cart.objects.get_or_create(user=request.user)
    item = get_object_or_404(CartItem, id=item_id, cart=cart)

    item.quantity += 1
    item.save()
    return redirect("cart:cart_summary")


@login_required
def decrease_quantity(request, item_id):
    cart, created = Cart.objects.get_or_create(user=request.user)
    item = get_object_or_404(CartItem, id=item_id, cart=cart)

    if item.quantity > 1:
        item.quantity -= 1
        item.save()
    else:
        item.delete()

    return redirect("cart:cart_summary")


@login_required
def delete_item(request, item_id):
    cart, created = Cart.objects.get_or_create(user=request.user)
    item = get_object_or_404(CartItem, id=item_id, cart=cart)

    item.delete()
    return redirect("cart:cart_summary")

from django.db import transaction   # <-- ADD THIS

@login_required
def checkout(request):
    cart, _ = Cart.objects.get_or_create(user=request.user)
    items = cart.items.select_related('subservice').all()
    total = sum(item.subservice.price * item.quantity for item in items)

    if request.method == "POST":
        date = request.POST.get("date")
        time_slot = request.POST.get("time_slot")
        payment_method = request.POST.get("payment_method")

        if not date or not time_slot:
            messages.error(request, "Please select a date and a time slot.")
            return redirect("cart:checkout")

        if not payment_method:
            messages.error(request, "Please select a payment method.")
            return redirect("cart:checkout")

        if not items:
            messages.error(request, "Your cart is empty.")
            return redirect("cart:cart_summary")

        try:
            with transaction.atomic():
                bookings = []

                for item in items:
                    sub = item.subservice
                    additional_charges = 49
                    price_at_booking = sub.price
                    total_amount = (price_at_booking * item.quantity) + additional_charges

                    booking = Booking.objects.create(
                        user=request.user,
                        subservice=sub,

                        service_name=sub.name,
                        service_description=sub.description,
                        service_image=sub.image,  # or sub.image.url depending on field type
                        service_tags=sub.tags,
                        service_rating=sub.rating,
                        service_location=sub.location,

                        date=date,
                        time_slot=time_slot,
                        estimated_duration="Approx 2 hours",
                        quantity=item.quantity,

                        price_at_booking=price_at_booking,
                        additional_charges=additional_charges,
                        total_amount=total_amount,

                        payment_method=payment_method,
                        payment_reference="DUMMY-REF-TMP"
                    )

                    bookings.append(booking)

                for b in bookings:
                    b.payment_reference = f"DUMMY-REF-{b.id}"
                    b.save(update_fields=['payment_reference'])

                cart.items.all().delete()

            messages.success(request, "Booking successful!")
            return redirect("cart:booking_success", booking_id=bookings[0].id)

        except Exception as e:
            print("BOOKING ERROR:", e)  # <-- KEY DEBUG LINE
            messages.error(request, "Something went wrong. Try again.")
            return redirect("cart:checkout")

    return render(request, "cart/checkout.html", {
        "items": items,
        "total": total,
        "user": request.user,
    })

@login_required
def booking_success(request, booking_id):
    return render(request, "cart/booking_success.html", {"booking_id": booking_id})

@login_required
def delete_all_items(request):
    cart = request.user.cart
    cart.items.all().delete()
    return redirect("services:index")

@login_required
def booking_history(request):
    bookings = Booking.objects.filter(user=request.user).order_by("-created_at")

    # Optional filters
    status = request.GET.get("status")
    q = request.GET.get("q")
    date = request.GET.get("date")

    if status:
        bookings = bookings.filter(status=status)

    if q:
        bookings = bookings.filter(
            service_name__icontains=q
        ) | bookings.filter(
            subservice_name__icontains=q
        ) | bookings.filter(
            booking_id__icontains=q
        )

    if date:
        bookings = bookings.filter(created_at__date=date)

    context = {
        "bookings": bookings,
        "selected_status": status,
        "search_query": q,
        "selected_date": date,
    }

    return render(request, "cart/booking_history.html", context)

@login_required
def booking_detail(request, booking_id):
    booking = get_object_or_404(Booking, id=booking_id, user=request.user)
    return render(request, "cart/booking_detail.html", {"booking": booking})


@login_required
@require_POST
def cancel_booking(request, booking_id):
    booking = get_object_or_404(Booking, id=booking_id, user=request.user)
    if booking.status == "Cancelled":
        messages.info(request, "Booking is already cancelled.")
        return redirect("cart:booking_history")

    # simple cancellation — set status, optionally refund logic
    booking.status = "Cancelled"
    booking.save()
    messages.success(request, "Booking cancelled successfully.")
    return redirect("cart:booking_history")

@login_required
def delete_booking(request, booking_id):
    booking = get_object_or_404(Booking, id=booking_id, user=request.user)
    booking.delete()
    messages.success(request, "Booking deleted successfully.")
    return redirect("cart:booking_history")


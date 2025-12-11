from django.conf import settings
from django.db import models    # <-- FIXED
from services.models import SubService


class Cart(models.Model):
    user = models.OneToOneField(
        settings.AUTH_USER_MODEL, 
        on_delete=models.CASCADE, 
        related_name='cart'
    )
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.username}'s Cart"

    @property
    def total_items(self):
        return sum(item.quantity for item in self.items.all())


class CartItem(models.Model):
    cart = models.ForeignKey(
        Cart, 
        on_delete=models.CASCADE, 
        related_name='items'
    )
    subservice = models.ForeignKey(SubService, on_delete=models.CASCADE)
    quantity = models.IntegerField(default=1)
    added_at = models.DateTimeField(auto_now_add=True)

    @property
    def total_price(self):
        return self.subservice.price * self.quantity

    def __str__(self):
        return f"{self.subservice.name} x {self.quantity}"

class Booking(models.Model):
    STATUS_CHOICES = [
        ("Pending", "Pending"),
        ("Confirmed", "Confirmed"),
        ("Completed", "Completed"),
        ("Cancelled", "Cancelled"),
    ]

    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    subservice = models.ForeignKey(SubService, on_delete=models.SET_NULL, null=True, blank=True)

    # Snapshot of service data at time of booking
    service_name = models.CharField(max_length=255)
    service_description = models.TextField()
    service_image = models.ImageField(upload_to="booking_images/", null=True, blank=True)
    service_tags = models.CharField(max_length=500, blank=True)
    service_rating = models.DecimalField(max_digits=3, decimal_places=1, null=True, blank=True)
    service_location = models.CharField(max_length=255, blank=True)

    # Booking Data
    date = models.DateField()
    time_slot = models.CharField(max_length=50)
    estimated_duration = models.CharField(max_length=50, blank=True)

    # Order quantity
    quantity = models.PositiveIntegerField(default=1)

    # Price Summary
    price_at_booking = models.DecimalField(max_digits=10, decimal_places=2)
    additional_charges = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    total_amount = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)


    # Payment
    payment_method = models.CharField(max_length=50)
    payment_reference = models.CharField(max_length=255, blank=True)

    # Status
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default="Confirmed")

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Booking #{self.id} - {self.service_name}"
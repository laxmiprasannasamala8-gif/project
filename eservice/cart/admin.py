from django.contrib import admin
from .models import Cart, CartItem, Booking

# Register your models here.
admin.site.register(Cart)
admin.site.register(CartItem)
admin.site.register(Booking)
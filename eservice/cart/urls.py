"""
URL configuration for eservice project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/6.0/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import path
from cart import views

app_name = "cart"

urlpatterns = [
    path("notifications/", views.notifications, name="notifications"),
    path("add/<int:sub_id>/", views.add_to_cart, name="add_to_cart"),
    path("summary/", views.cart_summary, name="cart_summary"),
    path("increase/<int:item_id>/", views.increase_quantity, name="increase"),
    path("decrease/<int:item_id>/", views.decrease_quantity, name="decrease"),
    path('delete/<int:item_id>/', views.delete_item, name='delete'),
    path("checkout/", views.checkout, name="checkout"),
    path("delete_all/", views.delete_all_items, name="delete_all"),
     path("history/<int:booking_id>/cancel/", views.cancel_booking, name="cancel_booking"),
     path("add/<int:sub_id>/", views.add_to_cart, name="add_to_cart"),
    path("summary/", views.cart_summary, name="cart_summary"),
    path("checkout/", views.checkout, name="checkout"),
    path("history/", views.booking_history, name="booking_history"),
    path("history/<int:booking_id>/", views.booking_detail, name="booking_detail"),
    path("history/<int:booking_id>/cancel/", views.cancel_booking, name="cancel_booking"),
    path("booking/success/<int:booking_id>/", views.booking_success, name="booking_success"),
    path("delete-booking/<int:booking_id>/", views.delete_booking, name="delete_booking"),




]
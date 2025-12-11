from django.contrib import admin
from .models import Service, SubService

@admin.register(Service)
class ServiceAdmin(admin.ModelAdmin):
    list_display = ("name", "slug", "rating", "starting_price")
    prepopulated_fields = {"slug": ("name",)}
    search_fields = ("name", "slug")
    list_filter = ("rating",)


@admin.register(SubService)
class SubServiceAdmin(admin.ModelAdmin):
    list_display = ("name", "service", "price", "rating", "review_count")
    list_filter = ("service", "rating")
    search_fields = ("name", "service__name", "tags")
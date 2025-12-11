from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import User
from .models import Profile
from .models import SavedAddress


# Register your models here.

class CustomUserAdmin(UserAdmin):
    fieldsets = UserAdmin.fieldsets + (
        ('Additional Info', {'fields': ('fullName', 'phone', 'city'),
        }),
    )

admin.site.register(User, CustomUserAdmin)

@admin.register(Profile)
class ProfileAdmin(admin.ModelAdmin):
	list_display = ('user', 'full_name', 'email', 'city', 'phone', 'created_at')
	search_fields = ('user__username', 'full_name', 'email', 'city', 'phone')

@admin.register(SavedAddress)
class SavedAddressAdmin(admin.ModelAdmin):
	list_display = ('id', 'user', 'name', 'city', 'state', 'zip', 'phone', 'is_default', 'updated_at')
	list_filter = ('is_default', 'city', 'state')
	search_fields = ('name', 'street', 'city', 'state', 'zip', 'phone')
	readonly_fields = ('created_at', 'updated_at')

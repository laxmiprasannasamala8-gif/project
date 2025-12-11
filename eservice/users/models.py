from django.contrib.auth.models import AbstractUser
from django.db import models
from django.dispatch import receiver
from django.db.models.signals import post_save
from django.conf import settings



# Create your models here.

class User(AbstractUser):
    fullName = models.CharField(max_length=100, blank=True, null=True)
    phone = models.CharField(max_length=10, blank=True, null=True)
    city = models.CharField(max_length=100, blank=True, null=True)

    def __str__(self):
        return self.username

    class Meta:
        ordering = ['-date_joined']

class Profile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='profile')

    full_name = models.CharField(max_length=150, blank=True)
    email = models.EmailField(blank=True)
    city = models.CharField(max_length=100, blank=True)
    phone = models.CharField(max_length=20, blank=True)

    profile_image = models.ImageField(upload_to='profile_images/', blank=True, null=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.user.username


@receiver(post_save, sender=User)
def create_or_update_user_profile(sender, instance, created, **kwargs):
    if created:
        # Auto-create an empty profile when a new user is created
        Profile.objects.create(user=instance)
    else:
        # Save existing profile on updates
        Profile.objects.get_or_create(user=instance)


class SavedAddress(models.Model):
    """Store saved delivery addresses for users.
    
    This model mirrors the client-side structure used in save.html/save.js
    but persists addresses in the database so they can be managed server-side.
    """
    user = models.ForeignKey(settings.AUTH_USER_MODEL, null=True, blank=True, on_delete=models.CASCADE, related_name='saved_addresses')
    name = models.CharField(max_length=200, help_text='Full name or address label')
    street = models.CharField(max_length=400, help_text='Street address')
    city = models.CharField(max_length=120)
    state = models.CharField(max_length=120, help_text='State or region')
    zip = models.CharField(max_length=40, help_text='Postal/PIN code')
    phone = models.CharField(max_length=40, blank=True, null=True)
    is_default = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-is_default', '-updated_at']
        verbose_name = 'Saved Address'
        verbose_name_plural = 'Saved Addresses'

    def __str__(self):
        return f"{self.name} — {self.street}, {self.city}, {self.state} {self.zip}"




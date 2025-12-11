from django.shortcuts import render, redirect
from django.contrib import messages
from django.contrib.auth import authenticate, login, logout, get_user_model
from django.shortcuts import render, redirect
from django.contrib.auth.hashers import make_password
from django.views.decorators.http import require_http_methods
from django.contrib.auth.decorators import login_required
from django.contrib.auth import logout
from django.shortcuts import redirect
from django.urls import reverse
from django.db import transaction, IntegrityError
from django.contrib.auth import get_user_model
User = get_user_model()
from .models import Profile
import re

def loginpage(request):
    if request.method == "POST":
        email_input = request.POST.get("email", "").strip()
        password = request.POST.get("password", "")

        # CASE 1: Try login assuming email is username
        user = authenticate(request, username=email_input, password=password)

        if user is None:
            # CASE 2: Email is not username → convert email → username
            try:
                u = User.objects.get(email=email_input)
                user = authenticate(request, username=u.username, password=password)
            except User.DoesNotExist:
                user = None

        if user is not None:
            login(request, user)
            return redirect("services:service_listing")
        else:
            messages.error(request, "Invalid email or password.")
            return render(request, "users/login.html")

    return render(request, "users/login.html")


def is_valid_email(email):
    pattern = r'^[^\s@]+@[^\s@]+\.[^\s@]+$'
    return re.match(pattern, email) is not None

def is_strong_password(password):
    if len(password) < 8:
        return False
    if not re.search(r'[a-z]', password):
        return False
    if not re.search(r'\d', password):
        return False
    if not re.search(r'[!@#$%^&*()_+\-=\[\]{};\':"\\|,.<>\/?]', password):
        return False
    return True


@require_http_methods(["GET", "POST"])
def signuppage(request):
    if request.method == 'POST':
        fullName = request.POST.get('fullName', '').strip()
        email = request.POST.get('email', '').strip()
        phone = request.POST.get('phone', '').strip()
        city = request.POST.get('city', '').strip()
        password = request.POST.get('password', '').strip()
        confirmPassword = request.POST.get('confirmPassword', '').strip()

        errors = {}

        # VALIDATIONS
        if not fullName:
            errors['fullName'] = "Full name is required"

        if not email:
            errors['email'] = "Email cannot be empty"
        elif not is_valid_email(email):
            errors['email'] = "Enter a valid email"
        elif User.objects.filter(username=email).exists():
            errors['email'] = "Email already registered"

        if not phone or not phone.isdigit() or len(phone) != 10:
            errors['phone'] = "Enter a valid 10-digit phone number"

        if not city:
            errors['city'] = "City cannot be empty"

        if not password or not is_strong_password(password):
            errors['password'] = "Password must be strong"

        if password != confirmPassword:
            errors['confirmPassword'] = "Passwords do not match"

        if errors:
            return render(request, "users/signup.html", {"errors": errors})

        try:
            with transaction.atomic():
                # Create user
                user = User.objects.create_user(
                    username=email,
                    email=email,
                    password=password
                )

                user.first_name = fullName
                user.fullName = fullName
                user.phone = phone
                user.city = city
                user.save()

                # Signal creates profile, but we update it
                profile, created = Profile.objects.get_or_create(user=user)
                profile.full_name = fullName
                profile.email = email
                profile.phone = phone
                profile.city = city
                profile.save()

                # Auto login
                login(request, user)

                messages.success(request, "Account created successfully!")
                return redirect("services:service_listing")

        except IntegrityError:
            messages.error(request, "An error occurred while creating your account. Please try again.")
            return render(request, "users/signup.html")

    return render(request, "users/signup.html")

@login_required
def manageprofile(request):
	profile, _ = Profile.objects.get_or_create(user=request.user)

	if request.method == 'POST':
		profile.full_name = request.POST.get('full_name', profile.full_name)
		profile.email = request.POST.get('email', profile.email)
		profile.city = request.POST.get('city', profile.city)
		profile.phone = request.POST.get('phone', profile.phone)
		# handle uploaded profile image
		if request.FILES.get('profile_image'):
			profile.profile_image = request.FILES['profile_image']
		profile.save()
		return redirect(reverse('users:manageprofile') + '?saved=1')


	saved = request.GET.get('saved') == '1'
	return render(request, 'users/manageprofile.html', {'profile': profile, 'saved': saved})

def help(request):
    return render(request, "users/help.html")

def settings(request):
    return render(request, "users/settings.html")

def saveaddress(request):
    return render(request, 'users/saveaddress.html')

def logout_user(request):
    logout(request)
    return redirect('services:index')   # or redirect('/home') depending on your URL config
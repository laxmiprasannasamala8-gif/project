from django.shortcuts import render, get_object_or_404
from django.db.models import Q
from .models import Service, SubService, CATEGORY_CHOICES


# --------------------------
# PRICE RANGE MAPPING
# --------------------------
PRICE_RANGES = {
    "under_300": (0, 299),
    "300_499": (300, 499),
    "500_799": (500, 799),
    "800_1199": (800, 1199),
    "1200_1999": (1200, 1999),
    "2000_4999": (2000, 4999),
    "5000_plus": (5000, None),
}


# Category display choices
CATEGORY_CHOICES = [
    ("beauty", "Beauty & Spa"),
    ("sanitization", "Sanitization"),
    ("appliance-repair", "Appliance Repair"),
    ("carpentry", "Carpentry"),
    ("painting-renovation", "Painting & Renovation"),
    ("automobile-repair", "Automobile Repair"),
    ("plumbing", "Plumbing"),
    ("it-computer", "IT & Computer"),
    ("food-event", "Food & Event Services"),
]

# --------------------------
# HOME PAGE
# --------------------------
def index(request):
    return render(request, "home/index.html")


# --------------------------
# MAIN SERVICE LISTING (9 CARDS PAGE)
# --------------------------
def service_listing(request):
    """
    Lists all main services (the 9 cards) and applies filters:
    - category
    - price
    - rating
    - location (optional)
    """

    services = Service.objects.all().order_by("name")

    # --------------------
    # GET FILTER VALUES
    # --------------------
    selected_categories = request.GET.getlist("category")
    selected_prices = request.GET.getlist("price")
    selected_rating = request.GET.get("rating")
    selected_locations = request.GET.getlist("location")

    # ------------- CATEGORY FILTER ---------------
    if selected_categories:
        services = services.filter(category__in=selected_categories)

    # ------------- PRICE FILTER ------------------
    if selected_prices:
        price_q = Q()
        for p in selected_prices:
            low, high = PRICE_RANGES.get(p, (None, None))
            if low is not None and high is None:
                price_q |= Q(starting_price__gte=low)
            elif low is not None and high is not None:
                price_q |= Q(starting_price__gte=low, starting_price__lte=high)
        services = services.filter(price_q)

    # ------------- RATING FILTER ------------------
    if selected_rating:
        try:
            min_rating = float(selected_rating)
            services = services.filter(rating__gte=min_rating)
        except:
            pass

    # ------------- LOCATION FILTER ----------------
    # Shows services that have subservices in selected cities
    if selected_locations:
        services = services.filter(subservices__location__in=selected_locations).distinct()

    return render(request, "services/service_listing.html", {
        "services": services,
        "category_choices": CATEGORY_CHOICES,
        "selected_categories": selected_categories,
        "selected_prices": selected_prices,
        "selected_rating": selected_rating,
        "selected_locations": selected_locations,
    })


# --------------------------
# SUBSERVICE LISTING (INSIDE A CARD)
# --------------------------
def service_detail(request, slug):
    """
    Shows all subservices related to one service + applies filters.
    """

    service = get_object_or_404(Service, slug=slug)
    subservices = SubService.objects.filter(service=service)

    # --------------------
    # GET FILTER VALUES
    # --------------------
    selected_prices = request.GET.getlist("price")
    selected_rating = request.GET.get("rating")
    selected_locations = request.GET.getlist("location")
    search_query = request.GET.get("search", "").strip()

    # ------------- PRICE FILTER ------------------
    if selected_prices:
        price_q = Q()
        for p in selected_prices:
            low, high = PRICE_RANGES.get(p, (None, None))
            if low is not None and high is None:
                price_q |= Q(price__gte=low)
            elif low is not None and high is not None:
                price_q |= Q(price__gte=low, price__lte=high)
        subservices = subservices.filter(price_q)

    # ------------- RATING FILTER ------------------
    if selected_rating:
        try:
            min_rating = float(selected_rating)
            subservices = subservices.filter(rating__gte=min_rating)
        except:
            pass

    # ------------- LOCATION FILTER ----------------
    if selected_locations:
        subservices = subservices.filter(location__in=selected_locations)

    # ------------- SEARCH FILTER ------------------
    if search_query:
        subservices = subservices.filter(
            Q(name__icontains=search_query) |
            Q(description__icontains=search_query)
        )

    return render(request, "subservices/subservice_listing.html", {
        "service": service,
        "subservices": subservices,
        "selected_prices": selected_prices,
        "selected_rating": selected_rating,
        "selected_locations": selected_locations,
    })


def main_services(request):
    services = Service.objects.all()
    return render(request, "services/service_listing.html", {"services": services})

def subservice_list(request, slug):
    service = get_object_or_404(Service, slug=slug)
    subservices = service.subservices.all()

    return render(request, "subservices/subservice_listing.html", {
        "service": service,
        "subservices": subservices
    })

def search_services(request):
    query = request.GET.get("q", "").strip()

    # Search in Main Services
    main_results = Service.objects.filter(
        Q(name__icontains=query) |
        Q(description__icontains=query) |
        Q(category__icontains=query)
    )

    # Search in Subservices
    sub_results = SubService.objects.filter(
        Q(name__icontains=query) |
        Q(description__icontains=query) |
        Q(tags__icontains=query) |
        Q(location__icontains=query) |
        Q(service__name__icontains=query)
    )

    return render(request, "search/search_results.html", {
        "query": query,
        "main_results": main_results,
        "sub_results": sub_results,
    })






























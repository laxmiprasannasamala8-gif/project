from django.db import models

CATEGORY_CHOICES = [
    ("beauty", "Beauty & Spa"),
    ("sanitization", "Sanitization"),
    ("appliance", "Appliance Repair"),
    ("carpentry", "Carpentry"),
    ("painting", "Painting & Renovation"),
    ("automobile", "Automobile Repair"),
    ("plumbing", "Plumbing"),
    ("computer", "IT & Computer"),
    ("food", "Food & Event"),
]



class Service(models.Model):
    name = models.CharField(max_length=100, unique=True)
    slug = models.SlugField(unique=True)  # URL: /services/beauty/
    category = models.CharField(max_length=50, choices=CATEGORY_CHOICES)
    description = models.CharField(max_length=255)
    image = models.ImageField(upload_to="services/")
    rating = models.DecimalField(max_digits=2, decimal_places=1, default=4.5)
    starting_price = models.IntegerField(default=0)

    def __str__(self):
        return self.name


class SubService(models.Model):
    service = models.ForeignKey(Service, on_delete=models.CASCADE, related_name="subservices")
    name = models.CharField(max_length=200)
    description = models.TextField()
    image = models.ImageField(upload_to='subservices/')
    price = models.IntegerField()
    rating = models.DecimalField(max_digits=2, decimal_places=1, default=4.5)
    review_count = models.IntegerField(default=0)
    tags = models.CharField(max_length=300, blank=True)  # comma-separated
    location = models.CharField(max_length=255,blank=True)

    def __str__(self):
        return self.name    

    @property
    def tags_list(self):
        if self.tags:
            return self.tags.split(",")
        return []


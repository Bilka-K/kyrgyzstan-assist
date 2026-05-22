from rest_framework import viewsets
from .models import Category, Place
from .serializers import CategorySerializer, PlaceSerializer


class CategoryViewSet(viewsets.ModelViewSet):
    queryset = Category.objects.all().order_by("slug")
    serializer_class = CategorySerializer


class PlaceViewSet(viewsets.ModelViewSet):
    queryset = Place.objects.select_related("category").all()
    serializer_class = PlaceSerializer
    filterset_fields = ["category", "city"]
    search_fields = ["name", "address"]
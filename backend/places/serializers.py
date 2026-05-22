from rest_framework import serializers
from .models import Category, Place


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ["id", "slug", "name_ru", "name_ky", "name_en"]


class PlaceSerializer(serializers.ModelSerializer):
    category_slug = serializers.CharField(source="category.slug", read_only=True)

    class Meta:
        model = Place
        fields = [
            "id", "name", "category", "category_slug",
            "address", "phone", "latitude", "longitude",
            "hours", "is_24_7", "description", "city",
            "created_at", "updated_at",
        ]
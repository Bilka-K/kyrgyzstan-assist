from rest_framework import serializers
from .models import Category, Place


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ["id", "slug", "name_ru", "name_ky", "name_en"]


class PlaceSerializer(serializers.ModelSerializer):
    category_slug = serializers.SlugField(source="category.slug", read_only=True)
    category_slug_write = serializers.SlugField(write_only=True, required=False)

    class Meta:
        model = Place
        fields = [
            "id",
            "name",
            "category",
            "category_slug",
            "category_slug_write",
            "address",
            "phone",
            "latitude",
            "longitude",
            "hours",
            "is_24_7",
            "description",
            "city",
            "created_at",
            "updated_at",
        ]
        read_only_fields = ["category"]

    def _set_category_from_slug(self, validated_data):
        slug = validated_data.pop("category_slug_write", None)
        if slug:
            validated_data["category"] = Category.objects.get(slug=slug)
        return validated_data

    def create(self, validated_data):
        validated_data = self._set_category_from_slug(validated_data)
        return super().create(validated_data)

    def update(self, instance, validated_data):
        validated_data = self._set_category_from_slug(validated_data)
        return super().update(instance, validated_data)

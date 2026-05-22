from django.contrib import admin
from .models import Category, Place


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ("slug", "name_ru", "name_ky", "name_en")
    search_fields = ("slug", "name_ru", "name_ky", "name_en")


@admin.register(Place)
class PlaceAdmin(admin.ModelAdmin):
    list_display = ("name", "category", "city", "phone", "is_24_7", "updated_at")
    list_filter = ("category", "city", "is_24_7")
    search_fields = ("name", "address", "phone")
    autocomplete_fields = ("category",)
    fieldsets = (
        (None, {"fields": ("name", "category", "description")}),
        ("Адрес и контакты", {"fields": ("city", "address", "phone", "hours", "is_24_7")}),
        ("Координаты", {"fields": ("latitude", "longitude")}),
    )
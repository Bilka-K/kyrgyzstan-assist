from django.db import models


class Category(models.Model):
    slug = models.SlugField(unique=True)
    name_ru = models.CharField(max_length=100)
    name_ky = models.CharField(max_length=100, blank=True)
    name_en = models.CharField(max_length=100, blank=True)

    class Meta:
        verbose_name = "Категория"
        verbose_name_plural = "Категории"

    def __str__(self):
        return self.name_ru


class Place(models.Model):
    name = models.CharField("Название", max_length=200)
    category = models.ForeignKey(Category, on_delete=models.PROTECT, related_name="places")
    address = models.CharField("Адрес", max_length=300, blank=True)
    phone = models.CharField("Телефон", max_length=50, blank=True)
    latitude = models.FloatField("Широта")
    longitude = models.FloatField("Долгота")
    hours = models.CharField("Часы работы", max_length=120, blank=True)
    is_24_7 = models.BooleanField("Круглосуточно", default=False)
    description = models.TextField("Описание", blank=True)
    city = models.CharField("Город", max_length=80, default="Бишкек")
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Место"
        verbose_name_plural = "Места"
        ordering = ["name"]

    def __str__(self):
        return f"{self.name} ({self.category.name_ru})"
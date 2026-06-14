from django.contrib import admin
from django.urls import path, include
from django.http import JsonResponse


def root(_request):
    return JsonResponse({
        "name": "Tez Jardam API",
        "endpoints": {
            "admin": "/admin/",
            "register": "/api/register/",
            "login": "/api/login/",
            "places": "/api/places/",
            "categories": "/api/categories/",
        },
    })


urlpatterns = [
    path("", root),
    path("admin/", admin.site.urls),
    path("api/", include("places.urls")),
]
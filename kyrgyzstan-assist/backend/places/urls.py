from django.urls import path
from rest_framework.routers import DefaultRouter
from .auth_views import login, logout, register
from .views import CategoryViewSet, PlaceViewSet

router = DefaultRouter()
router.register(r"categories", CategoryViewSet)
router.register(r"places", PlaceViewSet)

urlpatterns = [
    path("register/", register),
    path("login/", login),
    path("logout/", logout),
] + router.urls
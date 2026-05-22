from rest_framework.routers import DefaultRouter
from .views import CategoryViewSet, PlaceViewSet

router = DefaultRouter()
router.register(r"categories", CategoryViewSet)
router.register(r"places", PlaceViewSet)

urlpatterns = router.urls
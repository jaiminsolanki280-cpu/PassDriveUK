from django.urls import path
from .views import PublicPackageListView

urlpatterns = [
    path('packages/', PublicPackageListView.as_view(), name='public-packages'),
]
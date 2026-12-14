from rest_framework.generics import ListAPIView
from rest_framework.serializers import ModelSerializer
from .models import LessonPackage


class LessonPackageSerializer(ModelSerializer):
    class Meta:
        model = LessonPackage
        fields = [
            'id',
            'name',
            'slug',
            'description',
            'lessons_count',
            'duration_minutes',
            'price',
        ]


class PublicPackageListView(ListAPIView):
    serializer_class = LessonPackageSerializer
    authentication_classes = []
    permission_classes = []

    def get_queryset(self):
        return LessonPackage.objects.filter(is_active=True)
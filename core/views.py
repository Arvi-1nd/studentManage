from rest_framework.generics import (
    ListCreateAPIView,
    RetrieveUpdateDestroyAPIView,
    CreateAPIView,
    ListAPIView,
)
from rest_framework.permissions import IsAuthenticated, IsAdminUser
from rest_framework.response import Response
from rest_framework import status
from django.db import IntegrityError

from .models import Student, Attendance, Fee
from .serializers import (
    StudentSerializer,
    AttendanceSerializer,
    FeeSerializer
)
from .utils import send_sms


class StudentListCreateAPIView(ListCreateAPIView):
    queryset = Student.objects.all()
    serializer_class = StudentSerializer
    permission_classes = [IsAuthenticated, IsAdminUser]


class StudentDetailAPIView(RetrieveUpdateDestroyAPIView):
    queryset = Student.objects.all()
    serializer_class = StudentSerializer
    permission_classes = [IsAuthenticated, IsAdminUser]


class AttendanceHistoryAPIView(ListAPIView):
    serializer_class = AttendanceSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        queryset = Attendance.objects.select_related("student")

        date = self.request.query_params.get("date")
        standard = self.request.query_params.get("standard")
        student_id = self.request.query_params.get("student")

        if date:
            queryset = queryset.filter(date=date)

        if standard:
            queryset = queryset.filter(student__standard=standard)

        if student_id:
            queryset = queryset.filter(student_id=student_id)

        return queryset
class AttendanceListAPIView(ListAPIView):
    queryset = Attendance.objects.all()
    serializer_class = AttendanceSerializer
    permission_classes = [IsAuthenticated]

class FeeCreateAPIView(CreateAPIView):
    queryset = Fee.objects.all()
    serializer_class = FeeSerializer
    permission_classes = [IsAuthenticated, IsAdminUser]


class FeeListAPIView(ListAPIView):
    queryset = Fee.objects.all()
    serializer_class = FeeSerializer
    permission_classes = [IsAuthenticated]


class AttendanceCreateAPIView(CreateAPIView):
    queryset = Attendance.objects.all()
    serializer_class = AttendanceSerializer
    permission_classes = [IsAuthenticated, IsAdminUser]

    def create(self, request, *args, **kwargs):
        try:
            return super().create(request, *args, **kwargs)
        except IntegrityError:
            return Response(
                {"detail": "Attendance already marked for this student on this date"},
                status=status.HTTP_400_BAD_REQUEST
            )
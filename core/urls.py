from django.urls import path
from .views import (
    StudentListCreateAPIView,
    StudentDetailAPIView,
    AttendanceCreateAPIView,
    AttendanceListAPIView,
    FeeCreateAPIView,
    FeeListAPIView,
    AttendanceHistoryAPIView
)

urlpatterns = [
    # Students
    path("students/", StudentListCreateAPIView.as_view()),
    path("students/<int:pk>/", StudentDetailAPIView.as_view()),

    # Attendance
    path("attendance/", AttendanceCreateAPIView.as_view()),
    path("attendance/list/", AttendanceListAPIView.as_view()),
    path("attendance/history/", AttendanceHistoryAPIView.as_view()),

    # Fees
    path("fees/", FeeCreateAPIView.as_view()),
    path("fees/list/", FeeListAPIView.as_view()),
]

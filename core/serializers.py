from rest_framework import serializers
from .models import Student, Attendance, Fee

class StudentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Student
        fields = '__all__'

class AttendanceSerializer(serializers.ModelSerializer):
    student_id = serializers.PrimaryKeyRelatedField(
        queryset=Student.objects.all(),
        source="student",
        write_only=True
    )
    student = StudentSerializer(read_only=True)

    class Meta:
        model = Attendance
        fields = "__all__"

class FeeSerializer(serializers.ModelSerializer):
    student_id = serializers.PrimaryKeyRelatedField(
        queryset=Student.objects.all(),
        source="student",
        write_only=True
    )
    student = StudentSerializer(read_only=True)

    class Meta:
        model = Fee
        fields = "__all__"

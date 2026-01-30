from django.db import models

class Student(models.Model):
    first_name = models.CharField(max_length=100)
    last_name = models.CharField(max_length=100)

    standard = models.IntegerField()  # 1 to 12

    board = models.CharField(
        max_length=20,
        choices=[
            ('CBSE', 'CBSE'),
            ('STATE', 'STATE'),
            ('ICSE', 'ICSE'),
        ]
    )

    parent_name = models.CharField(max_length=100)
    parent_contact = models.CharField(max_length=15)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.first_name} ({self.standard})"


class Attendance(models.Model):
    student = models.ForeignKey(Student, on_delete=models.CASCADE)
    date = models.DateField()
    is_present = models.BooleanField(default=True)

    class Meta:
        unique_together = ('student', 'date')
        ordering = ["-date"]


class Fee(models.Model):
    student = models.ForeignKey(Student, on_delete=models.CASCADE)
    month = models.CharField(max_length=20)
    amount = models.DecimalField(max_digits=8, decimal_places=2)
    is_paid = models.BooleanField(default=False)
    paid_date = models.DateField(null=True, blank=True)

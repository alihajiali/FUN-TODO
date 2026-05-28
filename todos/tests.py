from django.urls import reverse
from rest_framework import status
from rest_framework.test import APITestCase
from .models import Todo

class TodoTests(APITestCase):
    def setUp(self):
        # ساخت یک نمونه تودو برای تست‌های Retrieve/Update/Delete
        self.todo = Todo.objects.create(title="Initial Task", description="Initial Desc")
        self.list_url = reverse('todo-list')
        self.detail_url = reverse('todo-detail', kwargs={'pk': self.todo.pk})

    def test_create_todo(self):
        """تست ایجاد تودو جدید"""
        data = {"title": "New Task", "description": "New Desc"}
        response = self.client.post(self.list_url, data, format='json')
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(Todo.objects.count(), 2)
        self.assertEqual(Todo.objects.latest('id').title, "New Task")

    def test_get_todo_list(self):
        """تست دریافت لیست تودو ها"""
        response = self.client.get(self.list_url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)

    def test_update_todo(self):
        """تست ویرایش تودو"""
        data = {"title": "Updated Task", "completed": True}
        response = self.client.patch(self.detail_url, data, format='json')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.todo.refresh_from_db()
        self.assertEqual(self.todo.title, "Updated Task")
        self.assertTrue(self.todo.completed)

    def test_delete_todo(self):
        """تست حذف تودو"""
        response = self.client.delete(self.detail_url)
        self.assertEqual(response.status_code, status.HTTP_204_NO_CONTENT)
        self.assertEqual(Todo.objects.count(), 0)

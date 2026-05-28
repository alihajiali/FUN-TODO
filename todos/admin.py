from django.contrib import admin
from .models import Todo

@admin.register(Todo)
class TodoAdmin(admin.ModelAdmin):
    list_display = ('id', 'title', 'completed', 'priority', 'created_at', 'updated_at')
    list_filter = ('completed', 'created_at', 'priority')
    search_fields = ('title', 'description')
    list_editable = ('completed', 'priority')
    readonly_fields = ('created_at', 'updated_at')
    fieldsets = (
        ('General Info', {
            'fields': ('title', 'description')
        }),
        ('Status', {
            'fields': ('completed',)
        }),
        ('Timestamps', {
            'fields': ('created_at', 'updated_at'),
            'classes': ('collapse',)
        }),
    )

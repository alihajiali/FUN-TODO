from django.apps import AppConfig

class TodosConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField' # pyright: ignore[reportAssignmentType]
    name = 'todos'
    verbose_name = 'Todo Management'
from django.db import models


class Pizza(models.Model):
    # Django ajoute automatiquement le champ id (clé primaire)
    name = models.CharField(max_length=50, unique=True)
    ingredients = models.JSONField()
    image_url = models.URLField()

    def __str__(self):
        return self.name

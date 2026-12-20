from rest_framework.generics import ListAPIView, RetrieveAPIView
from .models import Pizza
from .serializers import PizzaSerializer


# GET /api/pizzas/ : renvoie toutes les pizzas
class PizzaListApi(ListAPIView):
    queryset = Pizza.objects.order_by("id")
    serializer_class = PizzaSerializer


# GET /api/pizzas/1/ : renvoie une seule pizza, ou une erreur 404
class PizzaDetailApi(RetrieveAPIView):
    queryset = Pizza.objects.all()
    serializer_class = PizzaSerializer

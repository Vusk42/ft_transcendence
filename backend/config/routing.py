from django.urls import path
from config.consumers import PingConsumer

#routes for apps (ws/game/<id>/, ws/forum/, ...)
websocket_urlpatterns = [
    path("ws/ping/", PingConsumer.as_asgi()),
]

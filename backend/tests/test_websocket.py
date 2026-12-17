import pytest
from channels.testing import WebsocketCommunicator
from django.contrib.auth import get_user_model
from django.contrib.auth.models import AnonymousUser

from config.asgi import application
from config.consumers import CLOSE_UNAUTHENTICATED, PingConsumer

User = get_user_model()


def ping_communicator(user):
    comm = WebsocketCommunicator(PingConsumer.as_asgi(), "/ws/ping/")
    comm.scope["user"] = user
    return comm


async def assert_closed_unauthenticated(communicator):
    connected, _ = await communicator.connect()
    assert connected

    message = await communicator.receive_output()
    assert message["type"] == "websocket.close"
    assert message["code"] == CLOSE_UNAUTHENTICATED

    await communicator.disconnect()


@pytest.mark.asyncio
async def test_ping_pong():
    communicator = ping_communicator(User(username="alice"))

    connected, _ = await communicator.connect()
    assert connected

    await communicator.send_json_to({"type": "ping"})
    assert await communicator.receive_json_from() == {"type": "pong"}

    await communicator.disconnect()


@pytest.mark.asyncio
async def test_unknown_message_is_ignored():
    communicator = ping_communicator(User(username="alice"))
    await communicator.connect()

    await communicator.send_json_to({"type": "hello"})
    assert await communicator.receive_nothing()

    await communicator.send_json_to(["ping"])
    assert await communicator.receive_nothing()

    await communicator.disconnect()


@pytest.mark.asyncio
async def test_anonymous_is_closed():
    await assert_closed_unauthenticated(ping_communicator(AnonymousUser()))


@pytest.mark.asyncio
@pytest.mark.django_db(transaction=True)
async def test_anonymous_is_closed_full_stack():
    communicator = WebsocketCommunicator(
        application,
        "/ws/ping/",
        headers=[(b"origin", b"http://localhost")],
    )
    await assert_closed_unauthenticated(communicator)

@pytest.mark.asyncio
async def test_unknown_origin_is_refused():
    communicator = WebsocketCommunicator(
        application,
        "/ws/ping/",
        headers=[(b"origin", b"https://example.example")],
    )

    connected, _ = await communicator.connect()

    assert not connected

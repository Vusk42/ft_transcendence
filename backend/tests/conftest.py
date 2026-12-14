import pytest


@pytest.fixture(autouse=True)
def _channel_layers(settings):
    """Use in-memory channel layer for all tests."""
    settings.CHANNEL_LAYERS = {
        "default": {
            "BACKEND": "channels.layers.InMemoryChannelLayer",
        },
    }
